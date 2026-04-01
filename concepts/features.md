# OpenClaw Full Feature List

## Messaging Channels
- Built-in: WhatsApp, Telegram, Discord, iMessage
- Plugin: Mattermost, Matrix, Microsoft Teams, Nostr 등
- 그룹 채팅 (mention-based activation)
- DM safety: allowlist, pairing

## Agent Capabilities
- Embedded runtime with tool streaming
- Multi-agent routing with workspace/sender 기반 격리 세션
- 세션 처리: DM → shared "main", 그룹 → 격리
- 응답 streaming & chunking

## Authentication & Providers
- 35+ 모델 프로바이더 (Anthropic, OpenAI, Google 등)
- OAuth 기반 구독 인증
- 커스텀/셀프호스팅 호환 (vLLM, SGLang, Ollama, OpenAI-compatible, Anthropic-compatible)

## Media Processing
- 이미지, 오디오, 비디오, 문서 입출력
- 음성 노트 전사 (transcription)
- 다중 TTS 프로바이더

## Applications & Interfaces
- WebChat & Control UI (브라우저)
- macOS 메뉴바 앱
- iOS 노드 (pairing, Canvas, 카메라, 화면 녹화, 위치, 음성)
- Android 노드 (pairing, 채팅, 음성, Canvas, 카메라, 디바이스 명령)

## Tools & Automation
- 브라우저 자동화, 실행, 샌드박싱
- 웹 검색 (Brave, Perplexity, Gemini, Grok, Kimi, Firecrawl)
- 스케줄 작업 (cron, heartbeat)
- 워크플로우 파이프라인 (skills, plugins, Lobster)
