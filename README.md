# CoraOS Community Market Source (`coratvos-market`)

Official open-source community market source repository for **[CoraOS](https://github.com/xpfyg/coratvos)**, conforming to the **CoraOS Market Source Protocol (`coraos.market.v1`)**.

## Public Market Source URL

Paste this URL inside **CoraOS -> App Store -> Add Market Source**:

```text
https://raw.githubusercontent.com/xpfyg/coratvos-market/main/registry.json
```

## Indexed Applications (`coratvos-*`)

| App ID | Name | Runtime | Repository |
| --- | --- | --- | --- |
| `bilibili` | Bilibili TV | `web-channel` | [xpfyg/coratvos-bilibili](https://github.com/xpfyg/coratvos-bilibili) |
| `douban` | Douban Movie | `cora-react` | [xpfyg/coratvos-douban](https://github.com/xpfyg/coratvos-douban) |
| `qishui-music` | Qishui Music | `cora-react` | [xpfyg/coratvos-qishui-music](https://github.com/xpfyg/coratvos-qishui-music) |
| `youtube-tv` | YouTube TV | `web-channel` | [xpfyg/coratvos-youtube-tv](https://github.com/xpfyg/coratvos-youtube-tv) |
| `iqiyi` | iQIYI TV | `web-channel` | [xpfyg/coratvos-iqiyi](https://github.com/xpfyg/coratvos-iqiyi) |
| `qqvideo` | Tencent Video | `cora-react` | [xpfyg/coratvos-qqvideo](https://github.com/xpfyg/coratvos-qqvideo) |

## Submitting Your Own App

1. Host your CoraOS app as a public Git repository prefixed with `coratvos-<your-app-id>` containing a valid `app.json` (`coraos.app.v1`) and committed prebuilt `dist/` or `adapter/` assets.
2. Add an entry to [`registry.json`](./registry.json).
3. Run `node scripts/validate-registry.mjs` and open a Pull Request!
