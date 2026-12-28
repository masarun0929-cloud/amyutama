# D1 マイグレーション

適用状況（本番 `usatama-amyu-songlist-db`）:

| ファイル | 状態 | 備考 |
|---|---|---|
| `0001_song_requests.sql` | **未適用** | 楽曲リクエスト機能は導入しないため。将来使う場合のみ適用する |
| `0002_song_request_owner_token.sql` | **未適用** | 0001 とセット。0001 を適用した場合のみ必要 |
| `0003_community_timestamps.sql` | 適用済み | コミュニティタイムスタンプ（管理画面の打刻・申請審査） |

適用コマンド:

```
npx wrangler d1 execute usatama-amyu-songlist-db --remote --file d1/migrations/<file>.sql
```

0001 を適用しない限り `functions/api/song-requests/` を復活させないこと
（テーブルが無い状態でアクセスすると 500 になる）。
