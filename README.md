# SafePick App — Complete Role-Switch Interactive Prototype

React + Vite capstone prototype for:

**SafePick App: A School-Based Student Pickup Verification and Monitoring System for Abraham’s Faith Academy Inc., Tanza, Cavite**

## Run in VS Code

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (normally `http://localhost:5173`).

## Build / Vercel

```bash
npm run build
npm run preview
```

For Vercel, push the folder to GitHub and import it as a Vite project.

- Build command: `npm run build`
- Output directory: `dist`

## Demo accounts

| Role | Username / Email | Password |
| --- | --- | --- |
| Parent / Guardian | `parent@safepick.app` | `safepick` |
| Authorized Fetcher | `maria.santos` | `safepick` |
| Teacher / School Personnel | `teacher@safepick.app` | `safepick` |
| School Administrator | `admin@safepick.app` | `safepick` |

## Prototype modes

### Phone-to-Phone
Two phones are displayed. **Either phone can be changed to any of the four roles.** Changing a role remounts that device and returns it to Login.

The two phones share the same SafePick demo state, so approvals, revocations, pickup status, records, and parent/school notifications stay synchronized.

### Hardware Device
Shows:

- a school-owned hardware terminal; and
- one role-switchable phone beside it.

The hardware terminal can switch between:

- Teacher / School Personnel — QR verification, release, local/offline pickup processing; and
- School Administrator — the same administrator permissions available in Phone-to-Phone mode.

The phone beside the hardware can switch to any of the four SafePick roles.

## Role permissions

### Parent / Guardian
- linked students
- My QR
- request/view/revoke authorized fetchers
- receive pickup notifications
- set a registered Home location with a draggable pin
- open live post-pickup trip tracking from the pickup notification

### Authorized Fetcher
- limited account
- assigned student(s)
- own pickup QR
- no notification center
- no live-map/tracking-view permission
- registered phone acts only as the simulated GPS source after confirmed release

### Teacher / School Personnel
- scan/verify QR
- view registered fetcher/student information
- confirm release
- pickup dashboard and records
- invalid/revoked QR handling
- manual pickup fallback

### School Administrator
- manage fetcher accounts
- approve/reject fetcher requests
- create account before approval becomes active
- manage student records
- manage school-issued QR credentials
- view pickup records and school notifications
- disable/reactivate entire fetcher accounts
- no parent live-map permission

## Parent notification + tracking behavior

A confirmed release creates a simple pickup notification. There is **no pickup notification/live-trip box on the Parent Home screen**.

The parent opens **Notifications** and taps the pickup notification only if they want to view the live trip. Only the Parent / Guardian role can open the live tracking map.

## Home location prototype

Parent / Guardian → **Home Location** opens a self-contained demo map.

- tap anywhere to move the pin
- drag the HOME pin
- edit the destination label/address note
- save it per linked student

The selected pin is used as the destination shown in the simulated live trip. No paid map API is required for this prototype.

## Offline / synchronization simulation

Teacher hardware can store a pickup locally while the Internet toggle is off. The record is marked **Queued for Sync**. When Internet is restored, SafePick changes it to **Synced**, sends the parent app notification, and preserves the original pickup timestamp.

## Error handling included

- blank login fields
- wrong username/password
- disabled fetcher account
- required request information
- invalid contact number
- first-login password rules
- invalid/revoked QR
- retry scan
- manual pickup fallback acknowledgement
- account disable/reactivate confirmation
- authorization revocation confirmation
- request rejection confirmation
- local/offline transaction and later synchronization

## Prototype note

Authentication, QR scanning, GPS movement, local synchronization, and backend actions are simulated using shared React state for the capstone demonstration. A production deployment would require a real backend, authentication, database access rules, QR validation, device location permissions, and privacy/security controls.
