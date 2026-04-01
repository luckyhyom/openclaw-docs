# OpenClaw Documentation (Local Mirror)

https://docs.openclaw.ai/ 의 로컬 크롤링 결과.
필요할 때 참조/분석용으로 사용.

## 크롤링 완료 (핵심 문서)

### Start
- [Getting Started](start/getting-started.md) — 설치 및 초기 설정
- [Onboarding Wizard](start/wizard.md) — CLI 온보딩 위자드

### Gateway
- [Configuration](gateway/configuration.md) — 전체 설정 가이드
- [Remote Access](gateway/remote.md) — 원격 접근 (SSH, Tailscale)
- [Security](gateway/security.md) — 보안, 위협 모델, 인증
- [Troubleshooting](gateway/troubleshooting.md) — 문제 해결

### Channels
- [Slack](channels/slack.md) — Slack 통합 (Socket Mode, HTTP, threading, streaming)

### Concepts
- [Features](concepts/features.md) — 전체 기능 목록
- [Multi-Agent](concepts/multi-agent.md) — 멀티 에이전트 라우팅, 세션 격리

### Tools
- [Overview](tools/overview.md) — 내장 도구, 프로필, 그룹

## 미크롤링 (필요시 추가)

사이트에 400+ 페이지 존재. 아래는 아직 크롤링하지 않은 주요 섹션:

- CLI Reference (50+ 명령어)
- Model Providers (40+ 프로바이더)
- Automation (cron, webhooks, polling, standing orders)
- Plugins (building, SDK, testing)
- Install (Docker, Kubernetes, cloud platforms)
- Channels (Telegram, WhatsApp, Discord, Signal 등 40+)
- Nodes (iOS, Android)

필요한 페이지가 있으면 `https://docs.openclaw.ai/<path>` 를 WebFetch로 추가 크롤링.

## Source
- 원본: https://docs.openclaw.ai/
- 전체 인덱스: https://docs.openclaw.ai/llms.txt
- 크롤링 날짜: 2026-04-01
