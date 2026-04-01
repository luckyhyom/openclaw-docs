# Remote Access

## 아키텍처
게이트웨이 WebSocket → loopback:18789 → SSH 또는 tailnet으로 포워딩

## SSH 터널
```bash
ssh -N -L 18789:127.0.0.1:18789 user@host
```

## CLI 원격 설정
```json5
{
  gateway: {
    mode: "remote",
    remote: {
      url: "ws://127.0.0.1:18789",
      token: "your-token",
    },
  },
}
```

## 인증 우선순위
- Explicit (--token, --password) 최우선
- Local: OPENCLAW_GATEWAY_TOKEN → gateway.auth.token → gateway.remote.token
- Remote: gateway.remote.token → OPENCLAW_GATEWAY_TOKEN → gateway.auth.token
