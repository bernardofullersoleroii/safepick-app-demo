# SafePick Capstone Demo Guide

## 1. Start with Phone-to-Phone

There are only **two phones**. Use the Role dropdown above either phone to change it to any SafePick role. Every role change starts at Login.

Suggested setup:

- Device 01 → Authorized Fetcher
- Device 02 → Teacher / School Personnel

Login:

- Fetcher: `maria.santos` / `safepick`
- Teacher: `teacher@safepick.app` / `safepick`

Show Maria's QR, then use the Teacher phone to scan, verify Sofia, and confirm release.

## 2. Show the Parent notification + live trip

Change either phone to Parent / Guardian.

- Login: `parent@safepick.app` / `safepick`
- The Home screen intentionally has no pickup-notification/live-trip box.
- Open **Notifications**.
- Tap the Pickup Confirmed notification to open the live trip.
- Only Parent / Guardian has the live-map view.

## 3. Show Home Location

Parent Home → **Home Location**.

- tap anywhere on the demo map or drag the HOME pin
- change the location label/address note if desired
- Save as Home
- a tracked pickup uses that saved destination on the parent's live-trip screen

## 4. Show authorization revocation

Parent → Authorized Fetchers → Maria Santos → Revoke Authorization.

The shared state updates immediately:

- school notification is created
- Maria loses authorization for that child
- the QR can no longer authorize pickup of the revoked child
- Maria has no parent tracking map or notification center

Switch another phone to Teacher / School Personnel and scan again to show the invalid/revoked QR error path.

## 5. Show school approval + fetcher account creation

Use the role selectors:

- one phone → Parent / Guardian
- other phone → School Administrator

Admin login: `admin@safepick.app` / `safepick`

Use the preloaded Carla Mendoza request or create another request from the Parent role.

Admin → Fetcher Requests → **Create Account & Approve**.

The parent can then open Authorized Fetchers / the approval notification to see the school-created temporary login credentials. A newly created fetcher is forced to create a private password on first login.

## 6. Show Hardware Device mode

Hardware mode has two independent role controls:

### School hardware role
- Teacher / School Personnel
- School Administrator

Teacher hardware login: `teacher@safepick.app` / `safepick`

Admin hardware login: `admin@safepick.app` / `safepick`

The Administrator hardware uses the same permissions as the Administrator phone app.

### Phone beside the hardware
Can switch to any role:
- Parent / Guardian
- Authorized Fetcher
- Teacher / School Personnel
- School Administrator

## 7. Show offline synchronization

With Hardware role set to Teacher / School Personnel:

1. Turn Internet Off.
2. Log in to teacher hardware.
3. Scan/verify a valid credential.
4. Confirm release.
5. SafePick stores the pickup locally as Queued for Sync.
6. Turn Internet Back on.
7. The record becomes Synced while preserving the original pickup time.
8. Parent notification appears after synchronization.

Printed QR can still support verification, but printed QR alone has no phone/GPS source for live tracking.
