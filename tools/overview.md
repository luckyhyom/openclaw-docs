# OpenClaw Tools

## 개요
"에이전트가 텍스트 생성 이외에 하는 모든 것은 tool을 통해 이루어진다."

## 3계층 아키텍처

- **Tools**: 에이전트가 호출하는 함수 (exec, browser, web_search, message 등)
- **Skills**: 시스템 프롬프트에 주입되는 마크다운 파일 (SKILL.md)
- **Plugins**: 채널, 프로바이더, 도구, 스킬 등을 패키징

## Built-in Tools

| Tool | 기능 |
|------|------|
| `exec` / `process` | 셸 명령 실행, 백그라운드 프로세스 관리 |
| `code_execution` | 샌드박스 Python 실행 |
| `browser` | Chromium 브라우저 제어 (navigate, click, screenshot) |
| `web_search` / `x_search` / `web_fetch` | 웹 검색, X 검색, 페이지 fetch |
| `read` / `write` / `edit` | 파일 I/O |
| `apply_patch` | 멀티 hunk 파일 패치 |
| `message` | 모든 채널로 메시지 전송 |
| `canvas` | 노드 Canvas (present, eval, snapshot) |
| `nodes` | 페어링된 디바이스 관리 |
| `cron` / `gateway` | 스케줄 작업, 게이트웨이 재시작 |
| `image` / `image_generate` | 이미지 분석/생성 |
| `sessions_*` / `agents_list` | 세션 관리, 서브 에이전트 |

## Tool 설정

### Allow / Deny
```json5
{
  tools: {
    allow: ["group:fs", "browser", "web_search"],
    deny: ["exec"],
  },
}
```
Deny가 항상 우선.

### Tool Profiles
- `full` — 전체 (기본)
- `coding` — 파일 I/O, 런타임, 세션, 메모리, 이미지
- `messaging` — 메시징, 세션 list/history/send/status
- `minimal` — `session_status` only

### Tool Groups
| Group | 포함 |
|-------|------|
| `group:runtime` | exec, bash, process, code_execution |
| `group:fs` | read, write, edit, apply_patch |
| `group:sessions` | sessions_list, sessions_history, sessions_send, sessions_spawn, sessions_yield, subagents, session_status |
| `group:memory` | memory_search, memory_get |
| `group:web` | web_search, x_search, web_fetch |
| `group:ui` | browser, canvas |
| `group:automation` | cron, gateway |
| `group:messaging` | message |
| `group:nodes` | nodes |
| `group:openclaw` | 모든 built-in 도구 (플러그인 제외) |

### Provider별 제한
```json5
{
  tools: {
    profile: "coding",
    byProvider: {
      "google-antigravity": { profile: "minimal" },
    },
  },
}
```

## Plugin-Provided Tools
- **Lobster** — 타입 워크플로우 런타임
- **LLM Task** — JSON-only LLM 단계
- **Diffs** — diff 뷰어
- **OpenProse** — 마크다운 워크플로우 오케스트레이션
