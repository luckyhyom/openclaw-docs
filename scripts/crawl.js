#!/usr/bin/env node
/**
 * OpenClaw 문서 사이트 전체 크롤링 스크립트.
 * llms.txt에서 URL 목록을 추출하고, 각 페이지를 HTML fetch → Markdown 변환 → 파일 저장.
 *
 * 사용법:
 *   node scripts/crawl.js
 *   node scripts/crawl.js --concurrency 5
 *   node scripts/crawl.js --delay 500
 */

import { writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const BASE_URL = 'https://docs.openclaw.ai';
const OUTPUT_DIR = join(__dirname, '..');
const DEFAULT_CONCURRENCY = 3;
const DEFAULT_DELAY_MS = 300;

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 2) {
    args[argv[i].replace(/^--/, '')] = argv[i + 1];
  }
  return args;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * llms.txt 또는 sitemap.xml에서 URL 목록을 추출한다.
 */
async function fetchUrlList() {
  // llms.txt 시도
  console.log('llms.txt에서 URL 목록 가져오는 중...');
  const llmsRes = await fetch(`${BASE_URL}/llms.txt`);
  if (llmsRes.ok) {
    const text = await llmsRes.text();
    const urls = text.match(/https?:\/\/docs\.openclaw\.ai\/[^\s)>\]"]+/g) || [];
    // 상대 경로도 추출
    const relPaths = text.match(/(?:^|\s)\/[a-z][a-z0-9\-\/]*/gm) || [];
    for (const p of relPaths) {
      const trimmed = p.trim();
      if (trimmed && trimmed !== '/') {
        urls.push(`${BASE_URL}${trimmed}`);
      }
    }
    const unique = [...new Set(urls)].filter((u) => !u.endsWith('.txt') && !u.endsWith('.xml') && !u.endsWith('.json'));
    if (unique.length > 0) {
      console.log(`llms.txt에서 ${unique.length}개 URL 추출`);
      return unique;
    }
  }

  // sitemap.xml 폴백
  console.log('llms.txt 실패, sitemap.xml 시도...');
  const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`);
  if (sitemapRes.ok) {
    const xml = await sitemapRes.text();
    const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    console.log(`sitemap.xml에서 ${urls.length}개 URL 추출`);
    return urls;
  }

  throw new Error('llms.txt와 sitemap.xml 모두 실패');
}

/**
 * HTML에서 메인 콘텐츠를 추출하고 간단한 Markdown으로 변환한다.
 */
function htmlToMarkdown(html, url) {
  // <main> 또는 <article> 또는 특정 컨텐츠 영역 추출
  let content = html;

  // Mintlify의 메인 콘텐츠 영역 추출 시도
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)
    || html.match(/<article[^>]*>([\s\S]*?)<\/article>/i)
    || html.match(/<div[^>]*id="content"[^>]*>([\s\S]*?)<\/div>/i);

  if (mainMatch) {
    content = mainMatch[1];
  }

  // script, style, nav, footer, header 태그 제거
  content = content.replace(/<script[\s\S]*?<\/script>/gi, '');
  content = content.replace(/<style[\s\S]*?<\/style>/gi, '');
  content = content.replace(/<nav[\s\S]*?<\/nav>/gi, '');
  content = content.replace(/<footer[\s\S]*?<\/footer>/gi, '');
  content = content.replace(/<header[\s\S]*?<\/header>/gi, '');
  content = content.replace(/<svg[\s\S]*?<\/svg>/gi, '');

  // HTML → Markdown 변환
  // 헤딩
  content = content.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '\n# $1\n');
  content = content.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n## $1\n');
  content = content.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n### $1\n');
  content = content.replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, '\n#### $1\n');
  content = content.replace(/<h5[^>]*>([\s\S]*?)<\/h5>/gi, '\n##### $1\n');
  content = content.replace(/<h6[^>]*>([\s\S]*?)<\/h6>/gi, '\n###### $1\n');

  // 코드 블록 (pre > code)
  content = content.replace(/<pre[^>]*>\s*<code[^>]*class="[^"]*language-(\w+)"[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/gi,
    (_, lang, code) => `\n\`\`\`${lang}\n${decodeEntities(code).trim()}\n\`\`\`\n`);
  content = content.replace(/<pre[^>]*>\s*<code[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/gi,
    (_, code) => `\n\`\`\`\n${decodeEntities(code).trim()}\n\`\`\`\n`);
  content = content.replace(/<pre[^>]*>([\s\S]*?)<\/pre>/gi,
    (_, code) => `\n\`\`\`\n${decodeEntities(code).trim()}\n\`\`\`\n`);

  // 인라인 코드
  content = content.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, '`$1`');

  // 링크
  content = content.replace(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)');

  // 볼드, 이탤릭
  content = content.replace(/<(strong|b)>([\s\S]*?)<\/\1>/gi, '**$2**');
  content = content.replace(/<(em|i)>([\s\S]*?)<\/\1>/gi, '*$2*');

  // 리스트
  content = content.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n');
  content = content.replace(/<\/?[ou]l[^>]*>/gi, '\n');

  // 테이블
  content = content.replace(/<table[\s\S]*?<\/table>/gi, (table) => {
    const rows = [];
    const rowMatches = table.match(/<tr[^>]*>[\s\S]*?<\/tr>/gi) || [];
    for (const row of rowMatches) {
      const cells = [];
      const cellMatches = row.match(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi) || [];
      for (const cell of cellMatches) {
        const text = cell.replace(/<[^>]+>/g, '').trim();
        cells.push(text);
      }
      rows.push(cells);
    }
    if (rows.length === 0) return '';
    const header = `| ${rows[0].join(' | ')} |`;
    const separator = `| ${rows[0].map(() => '---').join(' | ')} |`;
    const body = rows.slice(1).map((r) => `| ${r.join(' | ')} |`).join('\n');
    return `\n${header}\n${separator}\n${body}\n`;
  });

  // 단락
  content = content.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, '\n$1\n');
  content = content.replace(/<br\s*\/?>/gi, '\n');
  content = content.replace(/<hr\s*\/?>/gi, '\n---\n');

  // blockquote
  content = content.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, text) => {
    return text.split('\n').map((line) => `> ${line.trim()}`).join('\n');
  });

  // 남은 태그 제거
  content = content.replace(/<[^>]+>/g, '');

  // HTML 엔티티 디코딩
  content = decodeEntities(content);

  // 빈 줄 정리
  content = content.replace(/\n{3,}/g, '\n\n').trim();

  // 원본 URL 주석
  return `<!-- Source: ${url} -->\n\n${content}\n`;
}

function decodeEntities(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

/**
 * URL에서 파일 경로를 생성한다.
 */
function urlToFilePath(url) {
  const path = new URL(url).pathname.replace(/^\//, '').replace(/\/$/, '');
  if (!path) return 'index.md';
  return `${path}.md`;
}

/**
 * 단일 페이지를 fetch하고 저장한다.
 */
async function crawlPage(url, outputDir) {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'OpenClaw-Docs-Crawler/1.0' },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.log(`  ✗ ${res.status} ${url}`);
      return false;
    }
    const html = await res.text();
    const markdown = htmlToMarkdown(html, url);

    const filePath = join(outputDir, 'pages', urlToFilePath(url));
    mkdirSync(dirname(filePath), { recursive: true });
    writeFileSync(filePath, markdown);
    console.log(`  ✓ ${urlToFilePath(url)}`);
    return true;
  } catch (err) {
    console.log(`  ✗ ${url}: ${err.message}`);
    return false;
  }
}

/**
 * 동시성 제한 병렬 실행.
 */
async function crawlWithConcurrency(urls, outputDir, concurrency, delayMs) {
  let index = 0;
  let success = 0;
  let fail = 0;

  async function worker() {
    while (index < urls.length) {
      const i = index++;
      const ok = await crawlPage(urls[i], outputDir);
      if (ok) success++;
      else fail++;
      if (delayMs > 0) await sleep(delayMs);
    }
  }

  const workers = Array.from({ length: concurrency }, () => worker());
  await Promise.all(workers);
  return { success, fail };
}

async function main() {
  const args = parseArgs(process.argv);
  const concurrency = Number(args.concurrency) || DEFAULT_CONCURRENCY;
  const delayMs = Number(args.delay) || DEFAULT_DELAY_MS;

  console.log(`OpenClaw 문서 크롤링 시작 (concurrency: ${concurrency}, delay: ${delayMs}ms)\n`);

  const urls = await fetchUrlList();
  console.log(`\n총 ${urls.length}개 페이지 크롤링 시작...\n`);

  const { success, fail } = await crawlWithConcurrency(urls, OUTPUT_DIR, concurrency, delayMs);

  console.log(`\n완료: ${success}개 성공, ${fail}개 실패 (총 ${urls.length}개)`);
}

main().catch((err) => {
  console.error('크롤링 실패:', err.message);
  process.exit(1);
});
