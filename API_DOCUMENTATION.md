# API Documentation

This frontend communicates with the backend through a small API layer built in Next.js. Browser code does not call the backend directly; it sends requests to local route handlers (`/api/...`) which either handle auth locally or forward requests to the backend service.

## Base configuration

The backend base URL is configured through the environment variable:

- `NEXT_PUBLIC_API_BASE_URL`

Example:

```env
NEXT_PUBLIC_API_BASE_URL=https://api.example.com
```

## Request flow

### 1) Auth routes
The frontend exposes auth endpoints under `/api/auth/*`.

These routes interact with the backend auth service and set HTTP-only cookies for the access and refresh tokens.

### 2) Protected backend proxy
All application data APIs use the shared client helper in `src/lib/api-client.ts`.

This helper sends requests to:

```text
/api/proxy${path}
```

The server route at `src/app/api/proxy/[...path]/route.ts` then forwards the request to:

```text
${NEXT_PUBLIC_API_BASE_URL}/${path.join("/")}
```

It also forwards the `accessToken` cookie as the `Authorization` header when present.

## Common response format

The frontend expects the backend to return a standard envelope:

```json
{
  "success": true,
  "message": "Request successful",
  "data": {},
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 120,
    "totalPages": 6
  }
}
```

Fields:

- `success`: boolean status of the request
- `message`: user-friendly status/error message
- `data`: primary payload returned by the API
- `meta`: optional pagination information

Error responses follow the same structure, but `success` is usually `false` and `message` contains the error.

## Authentication and cookies

Authentication is stored in secure, HTTP-only cookies:

- `accessToken`
- `refreshToken`

These cookies are created by `src/lib/auth-cookies.ts`.

Typical expiration:

- access token: 1 day
- refresh token: 30 days

## Auth endpoints

### `POST /api/auth/register`
Registers a new user.

Request body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "StrongPassword123!",
  "phone": "+123456789"
}
```

Backend call:

```text
POST ${NEXT_PUBLIC_API_BASE_URL}/auth/register
```

### `POST /api/auth/login`
Logs in an existing user.

Request body:

```json
{
  "email": "john@example.com",
  "password": "StrongPassword123!"
}
```

On success, the server sets auth cookies and returns a success response.

### `POST /api/auth/google`
Signs in using a Google ID token.

Request body:

```json
{
  "idToken": "google-id-token"
}
```

### `POST /api/auth/demo-login`
Logs in using a predefined demo account for the requested role.

Request body:

```json
{
  "role": "ADMIN"
}
```

Supported roles are `ADMIN`, `USER`, and `DRIVER`.

### `POST /api/auth/verify-email`
Verifies a user email using the OTP code supplied by the backend.

Request body:

```json
{
  "email": "john@example.com",
  "otp": "123456"
}
```

### `POST /api/auth/forgot-password`
Starts the password reset flow.

Request body:

```json
{
  "email": "john@example.com"
}
```

### `POST /api/auth/reset-password`
Resets the password using a token or reset data provided by the backend.

Request body:

```json
{
  "email": "john@example.com",
  "token": "reset-token",
  "password": "NewStrongPassword123!"
}
```

### `POST /api/auth/logout`
Clears the auth cookies on the client.

## Protected API routes

The following routes are proxied through `/api/proxy/*` and require the access token for authenticated access when the backend enforces it.

### Ambulances

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/proxy/ambulances` | List ambulances |
| `POST` | `/api/proxy/ambulances` | Create an ambulance |
| `PATCH` | `/api/proxy/ambulances/:id` | Update ambulance details |

Example:

```ts
apiFetch<Ambulance[]>(`/ambulances?status=available`)
apiFetch<Ambulance>("/ambulances", { method: "POST", body: payload })
```

### Drivers

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/proxy/drivers` | List drivers |
| `GET` | `/api/proxy/drivers/me` | Fetch current driver profile |
| `POST` | `/api/proxy/drivers` | Create driver |
| `PATCH` | `/api/proxy/drivers/:id` | Update driver record |
| `DELETE` | `/api/proxy/drivers/:id` | Delete driver |
| `PATCH` | `/api/proxy/drivers/:id/verify` | Verify or reject driver |
| `PATCH` | `/api/proxy/drivers/me/availability` | Update driver availability |
| `PATCH` | `/api/proxy/drivers/me/license-photo` | Upload license photo |

Example payloads:

```json
{ "availability": "available" }
```

```json
{ "verificationStatus": "approved", "rejectionReason": "Missing documents" }
```

### Hospitals

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/proxy/hospitals` | List hospitals |
| `GET` | `/api/proxy/hospitals/active` | List active hospitals for destination selection |
| `POST` | `/api/proxy/hospitals` | Create hospital |
| `PATCH` | `/api/proxy/hospitals/:id/approve` | Approve a pending hospital |

### Emergency requests

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/proxy/emergency-requests` | List all emergency requests |
| `GET` | `/api/proxy/emergency-requests/my-requests` | Current user requests |
| `GET` | `/api/proxy/emergency-requests/driver/assigned` | Driver-assigned requests |
| `GET` | `/api/proxy/emergency-requests/:id` | Fetch one request |
| `POST` | `/api/proxy/emergency-requests` | Create request |
| `POST` | `/api/proxy/emergency-requests/:id/assign` | Assign ambulance |
| `PATCH` | `/api/proxy/emergency-requests/:id/status` | Update request status |
| `PATCH` | `/api/proxy/emergency-requests/:id/destination` | Set the destination using `{ "hospitalId": "hosp-123" }` |
| `PATCH` | `/api/proxy/emergency-requests/:id/cancel` | Cancel request |

Example update payload:

```json
{
  "status": "in_transit",
  "hospitalId": "hosp-123",
  "distanceKm": 8.4,
  "fareAmount": 4500
}
```

### Notifications

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/proxy/notifications` | Get notifications and unread count |
| `PATCH` | `/api/proxy/notifications/read-all` | Mark all notifications as read |

### Payments

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/proxy/payments/my-payments` | Get current user's payments |
| `GET` | `/api/proxy/payments/all-payments` | Get all payments (admin or support flow) |
| `POST` | `/api/proxy/payments/initiate` | Initiate a payment session |

Example:

```json
{
  "emergencyRequestId": "req-123",
  "gateway": "bkash"
}
```

### Admin

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/proxy/admin/dashboard-stats` | Dashboard summary |
| `GET` | `/api/proxy/admin/audit-logs` | Retrieve audit logs |
| `GET` | `/api/proxy/admin/users` | List users |
| `PATCH` | `/api/proxy/admin/users/:id/status` | Update user status |

### User profile and account management

| Method | Route | Description |
|---|---|---|
| `PATCH` | `/api/proxy/users/me` | Update the current user profile |
| `PATCH` | `/api/proxy/users/me/avatar` | Upload avatar image |
| `PATCH` | `/api/proxy/auth/change-password` | Change password |

Example profile update payload:

```json
{
  "name": "Updated Name",
  "phone": "+1234567890"
}
```

## Client helper usage

The shared frontend helper is:

```ts
apiFetch<T>(path, options)
```

It automatically:

- sends JSON requests unless `isFormData` is set
- sets the correct `Content-Type` for JSON payloads
- forwards to `/api/proxy${path}`
- parses the backend response envelope
- throws an `ApiError` when the response is not successful

Example:

```ts
const response = await apiFetch<User>("/users/me", {
  method: "PATCH",
  body: { name: "Jane Doe" },
});
```

## Notes

- Requests are sent with `cache: "no-store"` by default.
- File uploads are handled through `FormData` and the `isFormData` flag.
- All proxied calls expect the backend to return the standard `success/message/data` envelope.

This documentation reflects the actual API usage found in the frontend application and its server-side route wrappers.
