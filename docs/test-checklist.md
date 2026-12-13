# CivicPulse manual test checklist

Mark each line `[x]` when it passes. Run sections 1 to 12 with the mock and section 13 with the real backend.

## 0. Setup

- [ ] Mock: `.env` has `EXPO_PUBLIC_USE_MOCK=true`. Start with `npx expo start -c`. Log in with `mariam@example.com` and the seed password (`seedPassword` in `src/api/mock/seed.ts`).
- [ ] The **Dev tools** button shows above the content on My complaints, Notifications and Complaint details. It does not show in the real mode.
- [ ] Dev tools sheet: Fail, Empty lists, Expire session, Delay (0, 600, 2000, 5000 ms), Refresh lists, Reload lists, Open unknown complaint, Stop polling, a complaint picker and a status for every status below.

## 1. Startup

- [ ] The startup screen shows for at least 1 second, then goes to My complaints (signed in) or Log in (signed out).

## 2. Log in and Register

- [ ] Empty fields show field errors. Typing clears them.
- [ ] Wrong password shows "Email or password is not correct."
- [ ] Register with `mariam@example.com` shows that the email is already used.
- [ ] A new mock account starts with no complaints and no notifications.
- [ ] Button shows loading and ignores a second tap while loading.
- [ ] Fail on: a "no connection" banner shows on both screens.
- [ ] Expired session: the info banner "Your session ended. Please log in again." shows on Log in.

## 3. My complaints

- [ ] First load: 5 skeleton rows.
- [ ] List: newest first, card shows photo or the grey tile, status badge, short date.
- [ ] Empty lists on, Reload lists: "No complaints yet" with "New complaint".
- [ ] Fail on, Reload lists: error view "Could not load" with "Try again". Fail off, Try again: skeletons, then the list.
- [ ] Pull to refresh shows the spinner. Polls and focus refreshes never show it.
- [ ] Refresh on focus: leave the tab and come back.
- [ ] Account button opens the sheet with name, email and Log out. Log out works with Fail on.

## 4. Notifications

- [ ] Skeleton rows, then rows. Each row opens its complaint.
- [ ] Empty lists on: "Go to My complaints" opens the list.
- [ ] Fail on, Reload lists: "Could not load" with "Try again".

## 5. New complaint

- [ ] Empty description shows a field error. Photos add and remove.
- [ ] The location preview shows. Choose location keeps the draft text and photos.
- [ ] Send with Fail on: banner "Could not send. Your text and pictures are kept." Fail off, send again: the new complaint is first in the list with Submitted.
- [ ] Log out discards the draft.

## 6. Choose location

- [ ] "Finding your location", then the map. Confirm returns to the form.
- [ ] Location denied or unavailable shows the message with "Open Settings".
- [ ] A map error shows "Could not load the map".

## 7. Complaint details

- [ ] Loading view, then the complaint.
- [ ] Open unknown complaint: "Complaint not found" with "Back to My complaints".
- [ ] Fail on, Reload lists, open a complaint: "Could not load this complaint".
- [ ] Failed refresh with data loaded: see section 12.

### Status table

Set each status in Dev tools on one complaint. Check the list badge, the details screen, and the new top row on Notifications.

| Status | Badge label | Badge icon | Message | Action | Notification icon |
| --- | --- | --- | --- | --- | --- |
| `submitted` | Submitted | none | Your complaint was sent. | none | info |
| `ai_processing` | AI Processing | spinner (spins) | Your complaint is being checked. This can take a while. (title "Being checked") | none | spinner (still) |
| `blocked` | Blocked | blocked | This complaint was not accepted. | "Send a new complaint" | blocked |
| `under_review` | Under Review | search | The admin is reviewing your complaint. | none | search |
| `need_more_information` | Need More Information | helpCircle | The admin's question | Reply form (message and photos) | helpCircle |
| `approved` | Approved | none | The admin accepted your complaint. | none | checkCircle |
| `under_resolution` | Under Resolution | none | The admin is following up on your complaint. | none | info |
| `resolved` | Resolved | checkCircle | Marked as solved. Is the problem fixed? | Confirm solved, Reopen sheet | checkCircle |
| `closed` | Closed | lock | This complaint is closed. | none | lock |
| `rejected` | Rejected | xCircle | This complaint was rejected. | none | xCircle |
| `reopened` | Reopened | reopen | This complaint was reopened. | none | reopen |

- [ ] Each row above matches. The panel gives `blocked` and `rejected` a demo reason, and `need_more_information` a demo question.
- [ ] Reply form: empty message shows an error. Send moves the complaint to Under Review.
- [ ] Resolved: Confirm solved moves it to Closed. The Reopen sheet needs a reason and moves it to Reopened.
- [ ] Wrong state: change the status in the panel while a form is open, then send. A plain "changed" error shows.

## 8. Polling

- [ ] The seed list has Submitted and AI Processing complaints. With Fail on and nothing touched, the refresh warning Banner appears within about 4 seconds: the list is polling.
- [ ] Stop polling moves them to Under Review. Fail off, Refresh lists, Fail on, wait 10 seconds: no Banner appears. Polling has stopped.
- [ ] A status changed in the panel shows on the list within 3 seconds, on the details screen of that complaint within 3 seconds, and as a new row on Notifications. Keep Delay at 600 ms.
- [ ] A new complaint (Submitted) makes the list poll again.

## 9. Denied permissions

- [ ] Camera denied: message with "Open Settings" on New complaint.
- [ ] Photo library denied: message with "Open Settings".
- [ ] Location denied: see section 6.
- [ ] "Open Settings" opens the system settings of the app.

## 10. Failure switch

- [ ] Fail on: every request fails with the network message on every screen. Fail off: Try again works everywhere.
- [ ] Delay 5000 ms: loading views stay visible and buttons show loading. Reset Delay to 600 ms.

## 11. Expired session

- [ ] Turn on "Expire session on the next request", pull to refresh: the app goes to Log in with the info banner.
- [ ] The switch turns itself off after it fires. Log in again works.

## 12. Failed refresh with data loaded

- [ ] List loaded, Fail on, pull to refresh: data stays and the Banner "Could not refresh. Showing the last list we loaded." shows. Fail off, pull: the Banner goes.
- [ ] Same on Notifications ("Could not refresh. Showing the last notifications we loaded.") and on a complaint's details.

## 13. Screen reader

- [ ] A complaint card reads description, status and date, and says it opens the complaint.
- [ ] Skeletons are silent. The loading view reads "Loading" (or its message) as busy.
- [ ] Empty and error views read the title as a heading. Icons are never read.
- [ ] Every button and chip is at least 48 points high.

## 14. Real backend

Set `EXPO_PUBLIC_USE_MOCK=false`, `EXPO_PUBLIC_API_URL`, and (for refresh) `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` in `.env`. Restart with `npx expo start -c`.

- [ ] Log in with a resident account. The Account sheet shows first and last name.
- [ ] Wrong password: "Email or password is not correct." An admin account: "This app is for residents."
- [ ] Register works after Part 5 adds the phone field.
- [ ] My complaints loads (several requests). Photo thumbnails load. Dates look right (no "Invalid Date", correct day).
- [ ] A complaint made on the phone, with photos, shows as Under Review.
- [ ] An admin accepts it: after a pull to refresh (or 30 seconds) it shows Under Resolution, and Notifications has "Complaint Accepted".
- [ ] An admin marks it resolved: Resolved and "Complaint Resolved".
- [ ] An admin rejects it with a reason: Rejected, the reason shows, and "Complaint Rejected" shows the reason. No "Admin Override" text and no `[dept:...]` or `[orig_priority:...]` tags anywhere.
- [ ] Notifications has at most one row per complaint, none for Under Review.
- [ ] Confirm solved, Reopen and Reply fail with "This is not available yet." (until Part 5 hides them). No request is sent.
- [ ] Stop the backend, pull to refresh: the data stays with the refresh Banner. Reload the app: "Could not load" after up to 2 retries.
- [ ] Session refresh: with the Supabase values set, leave the app open for over an hour, then pull to refresh. It keeps working without a login. With the values empty, the same step goes to Log in with the info banner.
- [ ] A pin outside the compound is refused (after Part 5).

## 15. Compound helpers

Use a temporary `console.log` in any screen and remove it afterwards.

- [ ] `mapPointToLatLng({ x: 98, y: 102 })` gives latitude 30.02949 and longitude 31.4705684. `latLngToMapPoint` of that gives x 98, y 102.
- [ ] `mapPointToLatLng({ x: 500, y: 500 })` gives latitude 30.0275 and longitude 31.4729. `isInsideCompound` is true.
- [ ] `isInsideCompound(mapPointToLatLng({ x: 5, y: 5 }))` is false. `isInsideCompound(mapPointToLatLng({ x: 98, y: 102 }))` is true.
- [ ] With `EXPO_PUBLIC_FAKE_LOCATION=true` in a development run, `getFakeLocation()` gives the center. Without it, it gives null.

## Part 5: screens on the real backend

### Register

- [ ] With `01012345678` in Phone number, the account is created.
- [ ] With Phone number empty: "Enter your phone number." under the field, nothing is sent.
- [ ] With 10 or 12 digits: "Enter your 11-digit phone number." under the field.
- [ ] Real mode, a one-word name: "Enter your first and last name." under Name.
- [ ] Login has no phone field and works as before.

### Actions the backend cannot do

Mock mode (`EXPO_PUBLIC_USE_MOCK=true`):

- [ ] Resolved shows Confirm solved and Reopen, and both work.
- [ ] Need More Information shows the Reply form, and sending works.

Real mode:

- [ ] Resolved shows its message, no Confirm solved, no Reopen, no empty action bar.
- [ ] Need More Information, if it occurs, shows its message and no Reply form.

### Category

- [ ] Other is selected on a new complaint, and only one chip can be selected.
- [ ] The chips wrap and each is easy to tap.
- [ ] The chosen chip is still selected after Choose location and after the camera.
- [ ] After a send, the next new complaint starts on Other.
- [ ] Real mode: `/docs` shows the chosen category on the new complaint.
- [ ] With the screen reader on, each chip reads its name and whether it is selected.

### Location rule

Reference values with the default bounds: lat 30.0294900, lng 31.4705684 is inside (near the north-west corner); lat 30.031, lng 31.470 is outside.

- [ ] A pin inside the compound: Confirm works.
- [ ] A pin outside: Confirm is disabled and "That spot is outside the compound. Move the pin inside it." shows.
- [ ] Moving the pin back inside removes the message and enables Confirm.
- [ ] Phone physically outside the compound (fake location off): no pin is placed, the same message shows, tapping inside works.
- [ ] Permission denied: the location-off banner and Open Settings still show.
- [ ] `EXPO_PUBLIC_FAKE_LOCATION=true` in `.env`, then `npx expo start -c`: the pin starts at the compound center.

### Real-backend run-through

- [ ] Register, then log in.
- [ ] A wrong password shows "Email or password is not correct."
- [ ] An admin account is refused with "This app is for residents."
- [ ] Create a complaint with two photos. Both show on the details screen.
- [ ] It reaches Under Review.
- [ ] Admin accepts it in `/docs`: after a refresh it is Under Resolution and there is a notification.
- [ ] Admin rejects another with a reason: the reason shows, without the text "Admin Override".
- [ ] Backend stopped, app opened fresh: the network error view shows.
- [ ] Phone offline with the list already loaded: the list stays on screen.
