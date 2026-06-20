# KasiQuest

> Turn everyday health actions into a living township.

KasiQuest gamifies everyday health behaviour for South African township
("kasi") youth. Instead of passively tracking steps, medication and meals,
users watch their choices reshape a colourful virtual kasi in real time.
Walking restores the streets. Taking medication gives the avatar energy.
Healthy meals bring colour back to the community.

The goal is simple enough to understand in seconds: **keep your township
alive.**

---

## How it works

| Real action | In-game effect |
| --- | --- | --- |
| Walk (pedometer / HealthKit / Google Fit) | Streets light up & repair |
| Take medication (camera-verified) | Avatar gains energy |
| Log a healthy meal | Colour returns to the community |
| Complete daily missions | XP, ranks, township upgrades |

## Data Models

### Community Post
- `body`
- `created_at`
- `author` (user id)
- `image` (optional — disabled for medication verification)
- `likes`
- `comments`

### User
- `id`, `email`, `passwordHash` (bcrypt), `displayName`
- `avatar`, `xp`, `rank`, `streak`, `stepsToday`

### Mission
- `type` (steps | medication | meal), `target`, `progress`, `rewardXp`
- `completed`, `verified`, `date`

### Township
- buildings, streets, colour grading
- progression tied to XP & streaks

## API Outline

### Auth
- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`

### Profile
- `GET /profile`
- `PATCH /profile/avatar`

### Missions
- `GET /missions/today`
- `POST /missions/:id/complete`
- `POST /missions/:id/verification`

### Township
- `GET /township`
- `GET /township/progression`

### Steps
- `POST /steps/sync`
- `GET /steps/today`

### Community
- `GET /community/posts`
- `POST /community/posts`
- `POST /community/posts/:id/like`
- `POST /community/posts/:id/comments`

### Leaderboards
- `GET /leaderboards/daily`
- `GET /leaderboards/weekly`
- `GET /leaderboards/monthly`

## Security Requirements

- Store passwords using bcrypt.
- Use JWT for authenticated requests.
- Never store raw passwords.
- Validate image upload type and size.
- Disable gallery upload for medication verification.
- Store Guest Mode photos locally only.
- Use HTTPS in production.
- Protect community routes behind authentication.
- Add rate limiting for login and posting.

## Build Phases

### Phase 1: Prototype
- First screen
- Avatar selection
- Static township map
- Manual step progress input for testing
- Dynamic colour grading
- Guest Mode loop

### Phase 2: MVP
- Expo Pedometer integration
- Medication reminders
- Camera verification
- XP and ranks
- Login/register
- Backend persistence
- Basic dashboard

### Phase 3: Community
- Community Portal
- Likes and comments
- Leaderboards
- Weekly quests

### Phase 4: Polish
- More township upgrades
- Avatar cosmetics
- Better animations
- Cloud image storage
- HealthKit and Google Fit refinement

## Hackathon Pitch

KasiQuest turns everyday health actions into a living township. Instead of
just tracking steps, medication, and meals, users see their choices change a
colorful virtual kasi in real time. Walking restores the streets. Taking
medication gives the avatar energy. Healthy meals bring color back to the
community. The goal is simple enough to understand in seconds: keep your
township alive.

## Success Metrics

- Guest-to-register conversion rate
- Daily active users
- Average daily steps per user
- Medication mission completion rate
- 7-day streak rate
- Weekly quest completion rate
- Community post activity
- Retention after 7 and 30 days

## Why This Can Work

Gamification works when the reward loop is fast, visible, and tied to
identity. A kasi is a lived, shared place — turning it into the scoreboard
makes healthy behaviour feel like rebuilding your own community rather than
filling in a tracker. Guest Mode removes the sign-up wall, so users feel the
loop before committing; the daily mission streak and visible township decay
create a reason to come back tomorrow.

## Repository layout

```
KasiQuest/
├── README.md            # this spec
├── .gitignore
├── app/                 # Expo (React Native) mobile client
│   ├── app.json
│   ├── App.tsx
│   └── src/
│       ├── api/         # typed API client
│       └── theme/       # kasi colour palette + grading
└── backend/             # Express + TypeScript API
    ├── prisma/
    │   └── schema.prisma
    └── src/
        ├── index.ts
        ├── lib/         # jwt, db (Prisma)
        ├── middleware/  # auth, upload validation, rate limiting
        └── routes/      # auth, profile, missions, township,
                         # steps, community, leaderboards
```

## Getting started

### Backend
```bash
cd backend
cp .env.example .env          # set DATABASE_URL + JWT_SECRET
npm install
npx prisma migrate dev        # create the database
npm run dev                   # API on http://localhost:4000
```

### App
```bash
cd app
npm install
npx expo start                # scan the QR with Expo Go
```
