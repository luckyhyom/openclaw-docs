# OpenClaw Security

## Trust Model
개인 어시스턴트 배포 기준. 게이트웨이당 1명의 trusted operator.
`~/.openclaw`을 수정할 수 있는 사람 = trusted operator.

다중 사용자 격리: 별도 게이트웨이, 인증, OS 사용자/호스트 분리 권장.

## Security Audit
```bash
openclaw security audit
openclaw security audit --deep
openclaw security audit --fix
```

## Quick Hardened Baseline
```json5
{
  gateway: {
    mode: "local",
    bind: "loopback",
    auth: { mode: "token", token: "replace-with-long-random-token" },
  },
  session: { dmScope: "per-channel-peer" },
  tools: {
    profile: "messaging",
    deny: ["group:automation", "group:runtime", "group:fs", "sessions_spawn", "sessions_send"],
    fs: { workspaceOnly: true },
    exec: { security: "deny", ask: "always" },
    elevated: { enabled: false },
  },
}
```

## DM Access Model
`dmPolicy`: `pairing`(기본) | `allowlist` | `open` | `disabled`
Pairing: 미승인 발신자에게 1회용 코드 발급, 1시간 만료.

## Prompt Injection 대응
- DM: pairing/allowlist 잠금
- 그룹: mention gating
- 링크/첨부/붙여넣기를 hostile로 간주
- 샌드박싱 활성화
- 최신 최강 모델 사용 (작은 모델은 injection 취약)

## 파일 권한
- `~/.openclaw/openclaw.json`: 600
- `~/.openclaw`: 700

## Network
- `gateway.bind: "loopback"` 권장
- 0.0.0.0 인증 없이 노출 금지
- Tailscale Serve > LAN bind

## Gateway 인증
```json5
{
  gateway: {
    auth: { mode: "token", token: "your-token" },
  },
}
```
모드: `token`(권장) | `password` | `trusted-proxy`

## 인시던트 대응
1. Contain: 게이트웨이 중지, loopback 전환
2. Rotate: 토큰, 인증, API 키 교체
3. Audit: 로그, 세션, 설정 변경 검토
4. Collect: 타임스탬프, 버전, 트랜스크립트
