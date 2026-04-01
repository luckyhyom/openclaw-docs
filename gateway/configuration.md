# OpenClaw Configuration

## 설정 파일
`~/.openclaw/openclaw.json` (JSON5, 주석/trailing comma 허용)

## 설정 방법
```bash
openclaw onboard          # 전체 온보딩
openclaw configure        # 설정 위자드
openclaw config get <key>
openclaw config set <key> <value>
openclaw config unset <key>
```
또는 Control UI (http://127.0.0.1:18789)

## Minimal 설정
```json5
{
  agents: { defaults: { workspace: "~/.openclaw/workspace" } },
  channels: { whatsapp: { allowFrom: ["+15555550123"] } },
}
```

## 검증
스키마에 맞지 않으면 Gateway 시작 거부.
```bash
openclaw doctor       # 문제 진단
openclaw doctor --fix # 자동 수정
```

## 채널 DM Policy
`pairing`(기본) | `allowlist` | `open` | `disabled`

## 모델 설정
```json5
{
  agents: {
    defaults: {
      model: {
        primary: "anthropic/claude-sonnet-4-6",
        fallbacks: ["openai/gpt-5.2"],
      },
    },
  },
}
```
형식: `provider/model`

## 세션 관리
```json5
{
  session: {
    dmScope: "per-channel-peer",  // main | per-peer | per-channel-peer | per-account-channel-peer
    threadBindings: { enabled: true, idleHours: 24 },
    reset: { mode: "daily", atHour: 4, idleMinutes: 120 },
  },
}
```

## 샌드박싱
```json5
{
  agents: {
    defaults: {
      sandbox: {
        mode: "non-main",  // off | non-main | all
        scope: "agent",    // session | agent | shared
      },
    },
  },
}
```

## Cron Jobs
```json5
{
  cron: {
    enabled: true,
    maxConcurrentRuns: 2,
    sessionRetention: "24h",
  },
}
```

## Webhooks
```json5
{
  hooks: {
    enabled: true,
    token: "shared-secret",
    path: "/hooks",
    mappings: [{
      match: { path: "gmail" },
      action: "agent",
      agentId: "main",
      deliver: true,
    }],
  },
}
```

## Multi-Agent
```json5
{
  agents: {
    list: [
      { id: "home", default: true, workspace: "~/.openclaw/workspace-home" },
      { id: "work", workspace: "~/.openclaw/workspace-work" },
    ],
  },
  bindings: [
    { agentId: "home", match: { channel: "whatsapp", accountId: "personal" } },
    { agentId: "work", match: { channel: "whatsapp", accountId: "biz" } },
  ],
}
```

## Config 파일 포함 ($include)
```json5
{
  agents: { $include: "./agents.json5" },
}
```
중첩 10레벨까지 지원.

## Hot Reload
`hybrid`(기본) | `hot` | `restart` | `off`

## 환경변수
`.env` (현재 디렉토리) 및 `~/.openclaw/.env` (글로벌)
```json5
{
  env: {
    OPENROUTER_API_KEY: "sk-or-...",
    vars: { GROQ_API_KEY: "gsk-..." },
  },
}
```

변수 참조: `${VAR_NAME}` (대문자만, 미설정 시 에러)
