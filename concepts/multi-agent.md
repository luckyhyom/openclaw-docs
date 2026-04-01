# Multi-Agent Routing

## Core Concept
하나의 Gateway에서 여러 격리된 에이전트를 운영.

에이전트는 각각 독립된:
- **Workspace**: 파일, AGENTS.md/SOUL.md/USER.md, 페르소나 규칙
- **State directory** (`agentDir`): 인증 프로필, 모델 레지스트리, per-agent 설정
- **Session store**: 채팅 히스토리 + 라우팅 상태 (`~/.openclaw/agents/<agentId>/sessions`)

> 주의: `agentDir`을 에이전트 간 공유하면 auth/session 충돌 발생

## Routing Architecture

바인딩 매칭 우선순위 (most-specific wins):
1. Peer ID (가장 구체적)
2. Parent peer (스레드 상속)
3. Guild ID + Discord roles
4. Guild ID
5. Team ID (Slack)
6. Account ID
7. Channel-level fallback
8. Default agent

여러 조건 매칭 시 ALL 필드 AND 의미론.

## Path Structure
- Config: `~/.openclaw/openclaw.json`
- State: `~/.openclaw`
- Workspace: `~/.openclaw/workspace` 또는 `~/.openclaw/workspace-<agentId>`
- Agent dir: `~/.openclaw/agents/<agentId>/agent`

## Multi-Account Support
WhatsApp, Telegram, Discord, Slack, Signal 등에서 `accountId`로 계정 구분.

## 설정 예시

### WhatsApp Multi-Agent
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

### Split-Channel Routing
```json5
{
  bindings: [
    { agentId: "chat", match: { channel: "whatsapp" } },
    { agentId: "opus", match: { channel: "telegram" } },
  ],
}
```

### Per-Agent Sandbox
```json5
{
  agents: {
    list: [{
      id: "family",
      sandbox: { mode: "all", scope: "agent" },
      tools: { allow: ["read"], deny: ["exec", "write"] },
    }],
  },
}
```

## Session Management
DM → `agent:<agentId>:<mainKey>` (per-agent 'main' 세션으로 통합)

## Memory & Cross-Agent Search
`agents.list[].memorySearch.qmd.extraCollections`로 다른 에이전트 트랜스크립트 접근 가능.
