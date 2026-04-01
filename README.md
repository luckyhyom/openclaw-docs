# OpenClaw Documentation (Local Mirror)

https://docs.openclaw.ai/ 전체 문서를 로컬에 미러링한 저장소.

## 구조

```
openclaw-docs/
├── pages/           # 원본 크롤링 결과 (374 페이지, HTML → Markdown)
│   ├── start/       # 설치, 온보딩
│   ├── gateway/     # Gateway 설정, 보안, 원격 접근
│   ├── channels/    # Slack, Telegram, Discord 등 40+ 채널
│   ├── concepts/    # 에이전트, 세션, 멀티에이전트, 메모리
│   ├── tools/       # 내장 도구 (exec, browser, web_search 등)
│   ├── cli/         # CLI 명령어 레퍼런스
│   ├── providers/   # 모델 프로바이더 (Anthropic, Ollama 등)
│   ├── plugins/     # 플러그인 SDK
│   ├── install/     # Docker, K8s, 클라우드 설치
│   ├── automation/  # Cron, Webhook, Polling
│   ├── reference/   # 템플릿, 설정 레퍼런스
│   └── ...
├── scripts/
│   └── crawl.js     # 크롤링 스크립트 (재실행 가능)
└── package.json
```

## 사용법

### 특정 주제 찾기
```bash
grep -rl "키워드" pages/
```

### 재크롤링 (문서 업데이트 시)
```bash
node scripts/crawl.js
```

## 원본
- 사이트: https://docs.openclaw.ai/
- 인덱스: https://docs.openclaw.ai/llms.txt
- 크롤링 날짜: 2026-04-01
- 페이지 수: 374
