# OpenClaw Getting Started

## Overview
OpenClaw is a CLI tool for setting up a Gateway and chatting with AI assistants. The setup process takes approximately 5 minutes and results in a configured Gateway with authentication and working chat functionality.

## System Requirements
- Node.js (version 24 recommended, or 22.14+)
- API key from a supported model provider (Anthropic, OpenAI, Google 등)
- Windows: native Windows 또는 WSL2 (WSL2 권장)

## Installation Steps

### Step 1: Install OpenClaw
```bash
# macOS/Linux
curl -fsSL https://openclaw.ai/install.sh | bash

# Windows PowerShell
iwr -useb https://openclaw.ai/install.ps1 | iex
```
Alternative: Docker, Nix, npm

### Step 2: Run onboarding
```bash
openclaw onboard --install-daemon
```
모델 프로바이더 선택, API 키 설정, Gateway 설정을 안내하는 위자드 (약 2분)

### Step 3: Verify Gateway status
```bash
openclaw gateway status
```
Gateway가 port 18789에서 listen 중인지 확인

### Step 4: Open the dashboard
```bash
openclaw dashboard
```
브라우저에서 Control UI 실행

### Step 5: Send first message
Control UI에서 메시지 입력하거나 채널(Telegram 등) 설정

## Environment Variables
- `OPENCLAW_HOME` — 홈 디렉토리
- `OPENCLAW_STATE_DIR` — 상태 디렉토리
- `OPENCLAW_CONFIG_PATH` — 설정 파일 경로
