# DateAI API Documentation

Base URL: `https://api.dateai.com/api` (dev: `http://localhost:3000/api`)

All JSON. Authenticated endpoints require `Authorization: Bearer <accessToken>`.

## Authentication

### POST /auth/register
Register a new user and create an empty profile.
Body: `{ email, password, firstName, lastName, dateOfBirth, gender, sexualOrientation, phone? }`
Response: `{ user, accessToken, refreshToken }`

### POST /auth/login
Login with email + password.
Body: `{ email, password }`
Response: `{ user, accessToken, refreshToken }`

### POST /auth/refresh
Refresh access token using refresh token.
Body: `{ refreshToken }`
Response: `{ accessToken, refreshToken }`

### POST /auth/logout
Clear push token. Requires auth.

### POST /auth/forgot-password
Body: `{ email }`

### GET /auth/me
Current user. Requires auth.

## Users

### GET /users/me
Current user profile summary. Requires auth.

### GET /users/:id
Public user summary. Requires auth.

## Profiles

### GET /profiles/me
Own profile (photos, bio, preferences). Requires auth.

### PATCH /profiles/me
Update profile. Body: fields from `UpdateProfileDto`.

### POST /profiles/photos
Upload a photo reference. Body: `{ url, thumbnailUrl? }`. Max 6 photos.

### DELETE /profiles/photos/:photoId
Remove a photo.

### GET /profiles/discover
Discover profiles to swipe.
Query: `minAge, maxAge, maxDistanceKm, interests[], relationshipGoals[], gender[], recentlyActive, limit, offset`
Requires auth. Excludes current user and non-visible profiles.

## Matches

### POST /matches/like
Like/dislike a profile. Body: `{ targetUserId, action: "like"|"dislike"|"super_like" }`
Response: `{ matched: boolean, matchId }` — `matched: true` when mutual.

### GET /matches
List mutual matches. Requires auth.

### GET /matches/pending-likes
Profiles that liked you. Requires auth.

### DELETE /matches/:matchedUserId
Unmatch. Requires auth.

## Messages

### POST /messages
Send a message. Body: `{ conversationId, receiverId, type: "text"|"image"|"voice", content, mediaUrl?, mediaThumbnailUrl?, durationSeconds? }`

### GET /messages/conversation?conversationId=&limit=&offset=
Paginated messages for a conversation. Requires auth.

### GET /messages/conversations
List conversations with last message. Requires auth.

### PATCH /messages/read
Mark conversation messages read. Body: `{ conversationId }`. Requires auth.

## WebSocket (real-time)

Connect to `ws://localhost:3000/messaging` with `Authorization: Bearer <token>` in handshake auth.

Client → server events:
- `join_conversation` { conversationId }
- `send_message` { conversationId, ...message }
- `typing` { conversationId, userId, isTyping }
- `read_receipt` { conversationId, userId, messageIds[] }

Server → client events:
- `new_message` { message }
- `typing` { ... }
- `read_receipt` { ... }
- `online_status` { userId, online }

## Subscriptions (payments)

### POST /subscriptions/purchase
Verify a store receipt (Apple/Google). Body: PurchaseReceipt.

### GET /subscriptions/me
Current subscription tier/plan.

## Errors

All errors: `{ statusCode, timestamp, path, error: { code, message, field? } }`

Common codes: `UNAUTHORIZED`, `INVALID_CREDENTIALS`, `EMAIL_EXISTS`, `ACCOUNT_BANNED`,
`NOT_FOUND`, `VALIDATION_ERROR`, `RATE_LIMITED`.

## Rate limiting

Auth endpoints are rate-limited to protect against brute force.
