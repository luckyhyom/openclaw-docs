# Troubleshooting

## 기본 진단 순서
```bash
openclaw status
openclaw gateway status
openclaw logs --follow
openclaw doctor
openclaw channels status --probe
```

정상: Runtime: running, RPC probe: ok, 채널 connected/ready

## 주요 문제별 해결

### 응답 없음
- pairing 미승인, group mention gating, 채널 allowlist 확인
- `openclaw pairing list --channel <channel>`

### Dashboard 연결 불가
- URL, 인증 모드, 토큰 확인
- `openclaw gateway status --json`

### Gateway 미실행
- `gateway.mode="local"` 확인
- 포트 충돌: `EADDRINUSE`
- `openclaw gateway install --force && openclaw gateway restart`

### 채널 연결됨 / 메시지 안 옴
- DM policy, group allowlist, mention 설정 확인
- API 권한/scope 확인

### Cron/Heartbeat 미실행
- `openclaw cron status`, `openclaw cron list`
- quiet-hours, dm-blocked 등 skip 사유 확인

### 업그레이드 후 문제
- 인증/URL 동작 변경 확인
- bind + auth guardrail 강화 확인
- `openclaw gateway install --force`
