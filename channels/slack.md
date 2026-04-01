# OpenClaw Slack Integration

## Overview
Socket Mode(기본) 또는 HTTP Events API 모드로 Slack DM 및 채널 지원.

## Quick Setup (Socket Mode)

### Step 1: Slack 앱 생성 및 토큰
- Socket Mode 활성화
- App Token 생성 (`xapp-...`, `connections:write` scope)
- Bot Token 복사 (`xoxb-...`)

### Step 2: OpenClaw 설정
```json5
{
  channels: {
    slack: {
      enabled: true,
      mode: "socket",
      appToken: "xapp-...",
      botToken: "xoxb-...",
    },
  },
}
```

환경변수 폴백 (기본 계정만):
```bash
SLACK_APP_TOKEN=xapp-...
SLACK_BOT_TOKEN=xoxb-...
```

### Step 3: 이벤트 구독
Bot events: `app_mention`, `message.channels`, `message.groups`, `message.im`, `message.mpim`, `reaction_added`, `reaction_removed`, member changes, channel rename, pins.
App Home Messages Tab 활성화.

### Step 4: Gateway 시작
```bash
openclaw gateway
```

## HTTP Events API Mode

```json5
{
  channels: {
    slack: {
      enabled: true,
      mode: "http",
      botToken: "xoxb-...",
      signingSecret: "your-signing-secret",
      webhookPath: "/slack/events",
    },
  },
}
```

## Token Model
- Socket Mode: `botToken` + `appToken` 필수
- HTTP Mode: `botToken` + `signingSecret` 필수
- Config 토큰이 환경변수보다 우선
- `chat:write.customize` scope 추가 시 커스텀 에이전트 아이덴티티 가능

## Access Control

### DM Policy
`channels.slack.dmPolicy`: `pairing`(기본) | `allowlist` | `open` | `disabled`

### Channel Policy
`channels.slack.groupPolicy`: `open` | `allowlist` | `disabled`

채널 allowlist: `channels.slack.channels`에 채널 ID로 지정

### Mentions
채널 메시지는 기본적으로 mention-gated.
- explicit app mentions
- mention regex patterns
- reply-to-bot thread (implicit)

### Per-channel 설정
`channels.slack.channels.<id>`:
- `requireMention`
- `users` (allowlist)
- `allowBots`
- `skills`
- `systemPrompt`
- `tools`, `toolsBySender`

## Threading, Sessions, Reply Tags

- DM: `direct`, 채널: `channel`, MPIM: `group`
- `session.dmScope=main` → Slack DM을 에이전트 main 세션으로 통합
- 채널 세션: `agent:<agentId>:slack:channel:<channelId>`
- 스레드: `:thread:<threadTs>` suffix
- `channels.slack.thread.historyScope`: 기본 `thread`
- `channels.slack.thread.inheritParent`: 기본 `false`
- `channels.slack.thread.initialHistoryLimit`: 기본 20

### Reply Threading
`channels.slack.replyToMode`: `off`(기본) | `first` | `all`

## Media, Chunking, Delivery

### Inbound
- 파일 첨부 다운로드, media store에 저장
- 최대 20MB (`channels.slack.mediaMaxMb`)

### Outbound
- 텍스트 청킹: `channels.slack.textChunkLimit` (기본 4000)
- `channels.slack.chunkMode="newline"` → 문단 우선 분할
- 파일 전송: Slack API + `thread_ts`

## Commands

- 네이티브 Slack 명령어: 기본 비활성
- 활성화: `channels.slack.commands.native: true`
- Slash command: `channels.slack.slashCommand`으로 단일 설정

## Interactive Replies

```json5
{
  channels: {
    slack: {
      capabilities: {
        interactiveReplies: true,
      },
    },
  },
}
```

에이전트 디렉티브:
- `[[slack_buttons: Approve:approve, Reject:reject]]`
- `[[slack_select: Choose a target | Canary:canary, Production:production]]`

## Ack / Typing Reactions

### Ack Reaction
메시지 수신 시 이모지 반응 (`ackReaction`)
```
channels.slack.ackReaction: "eyes"
```

### Typing Reaction
처리 중 임시 반응, 완료 후 제거 (`typingReaction`)

## Text Streaming

`channels.slack.streaming`: `off` | `partial`(기본) | `block` | `progress`
`channels.slack.nativeStreaming`: 기본 `true`

요구사항:
1. Slack 앱 설정에서 Agents and AI Apps 활성화
2. `assistant:write` scope
3. Reply thread 필요

## Slack App Manifest

```json
{
  "display_information": {
    "name": "OpenClaw",
    "description": "Slack connector for OpenClaw"
  },
  "features": {
    "bot_user": {
      "display_name": "OpenClaw",
      "always_online": false
    },
    "app_home": {
      "messages_tab_enabled": true,
      "messages_tab_read_only_enabled": false
    },
    "slash_commands": [
      {
        "command": "/openclaw",
        "description": "Send a message to OpenClaw",
        "should_escape": false
      }
    ]
  },
  "oauth_config": {
    "scopes": {
      "bot": [
        "chat:write", "channels:history", "channels:read",
        "groups:history", "im:history", "im:read", "im:write",
        "mpim:history", "mpim:read", "mpim:write", "users:read",
        "app_mentions:read", "assistant:write", "reactions:read",
        "reactions:write", "pins:read", "pins:write", "emoji:read",
        "commands", "files:read", "files:write"
      ]
    }
  },
  "settings": {
    "socket_mode_enabled": true,
    "event_subscriptions": {
      "bot_events": [
        "app_mention", "message.channels", "message.groups",
        "message.im", "message.mpim", "reaction_added",
        "reaction_removed", "member_joined_channel",
        "member_left_channel", "channel_rename",
        "pin_added", "pin_removed"
      ]
    }
  }
}
```

## Troubleshooting

### 채널에서 응답 없음
확인: `groupPolicy`, 채널 allowlist, `requireMention`, per-channel `users`
```bash
openclaw channels status --probe
openclaw logs --follow
openclaw doctor
```

### DM 무시됨
확인: `dm.enabled`, `dmPolicy`, pairing/allowlist
```bash
openclaw pairing list slack
```
