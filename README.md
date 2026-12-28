## 🎬 Live Demo

Try the app here: https://ambulance-dispatch-frontend-rh8y.vercel.app

No sign-up needed. On the login page, click one of the **Try a demo account** buttons, or enter the credentials below.

| Role | Email | What you can explore |
| --- | --- | --- |
| User | demo.user@ambulance.app | Request an ambulance and track its status |
| Driver | demo.driver@ambulance.app | Accept and manage dispatches |
| Admin | demo.admin@ambulance.app | Manage users, drivers and requests, view reports |

Password for all demo accounts: `Demo@12345` These are shared demo accounts with sample data only. Please do not enter any real personal information.

## 3. One-Click Demo Login

The `/login` page has the email and password form, Google Sign-In, and below them three demo buttons: **Demo User**, **Demo Driver** and **Demo Admin**. Each button signs in through the normal login flow, using the existing login mutation, loading state, toasts and role-based redirect. There is no separate demo endpoint.

The demo credentials live in a constants file in the frontend. The three accounts are created in the backend database by a seed script, so nothing needs to be created by hand:

```bash
npm run seed:demo
```

The seed script (`prisma/seed-demo.ts` in the backend) is safe to run more than once. It creates the three accounts, an approved driver profile with an ambulance for the driver, and a sample hospital.