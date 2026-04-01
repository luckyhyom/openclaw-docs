# OpenClaw CLI Onboarding Wizard

## 명령어
```bash
openclaw onboard
```

## QuickStart Path (기본값)
- 로컬 게이트웨이 (loopback)
- 기본 워크스페이스
- 포트 18789
- 토큰 기반 인증 (자동 생성)
- Coding tools 프로필
- Per-channel-peer DM 격리
- Tailscale 비활성
- Telegram/WhatsApp: allowlist 모드

## Advanced Path
모든 설정 단계를 직접 제어

## 온보딩 단계 (Local Mode)

### Step 1: Model/Auth
프로바이더 선택 및 인증 (API key, OAuth, setup token)
- OpenAI-compatible, Anthropic-compatible, 커스텀 프로바이더 지원
- 기본 모델 선택
- 비대화형 배포시 `--secret-input-mode ref`

### Step 2: Workspace
기본: `~/.openclaw/workspace`

### Step 3: Gateway
포트, 바인드 주소, 인증 모드, Tailscale 설정

### Step 4: Channels
WhatsApp, Telegram, Discord, Google Chat, Mattermost, Signal, BlueBubbles, iMessage

### Step 5: Daemon
- macOS: LaunchAgent
- Linux/WSL2: systemd user unit

### Step 6: Health Check
Gateway 실행 및 상태 확인

### Step 7: Skills
추천 스킬 및 선택 의존성 설치

## 재실행 시
`--reset` 없으면 기존 설정 유지
`--reset-scope full` 시 워크스페이스 삭제 포함

## 에이전트 추가
```bash
openclaw agents add <name>
```
별도 워크스페이스, 세션, 인증 프로필 생성
기본 워크스페이스: `~/.openclaw/workspace-<agentId>`

## 웹 검색 설정
Perplexity, Brave, Gemini, Grok, Kimi 중 선택
나중에 재설정: `openclaw configure --section web`
