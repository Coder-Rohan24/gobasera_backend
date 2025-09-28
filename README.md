# GoBasera Backend (Express)

Simple Express.js backend serving announcements with JSON file persistence.

## Endpoints

| Method | Path | Description |
| ------ | ---- | ----------- |
| GET | /announcements | List all announcements (newest first) |
| POST | /announcements | Create announcement `{ title, description? }` |
| PATCH | /announcements/:id | Update status `{ status: 'active'|'closed' }` |
| POST | /announcements/:id/comments | Add a comment `{ comment }` |
| POST | /announcements/:id/react | Add reaction `{ type: 'like'|'dislike' }` |

## Run

```bash
npm install
npm run dev
```

Runs on http://localhost:4000
