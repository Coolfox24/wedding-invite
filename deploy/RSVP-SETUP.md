# Enable RSVPs at invite.sebmg.com

The frontend loads each invitation's permitted guests and saves their replies
through the same-origin API into SQLite. Nothing is automatically seeded in the
public container. Create one test guest privately using these host commands.

## Deploy the updated image

Commit/merge the RSVP changes into `main`, let **Build ARM64 wedding image** finish,
then pull and redeploy `ghcr.io/coolfox24/wedding-invite:latest` on your Docker host.
Keep the **same existing persistent volume** mounted at `/data` when replacing the
container. Do not delete or initialize a new volume over existing replies.

Set these container environment variables in your deployment configuration:

```dotenv
ALLOWED_ORIGINS=https://invite.sebmg.com
PUBLIC_BASE_URL=https://invite.sebmg.com/
DATABASE_PATH=/data/rsvp.sqlite
```

If using this repository's Compose file, set `WEDDING_ORIGIN=https://invite.sebmg.com`
in `.env`, then run:

```sh
docker compose pull
docker compose up -d
```

The origin has **no trailing slash**; the frontend base URL includes `/`. Saving
in the browser checks the exact allowed origin. Keep the API on the same HTTPS
hostname as the frontend. `TRUST_CLOUDFLARE_PROXY` should stay false unless callers
cannot bypass the tunnel and forge client IP headers. With it disabled, guests
behind the proxy share the IP limit; the invitation limit still applies separately.

## Private host contact details

Phone numbers and email addresses are not included in the frontend bundle. Set
`HOST_CONTACTS_JSON` on the server to show them in the FAQ after an invitation has
been authenticated. Without it, guests see a message to use the details they
already have. Missing, invalid, expired and revoked links never receive contacts.

On your Docker host, create `./secrets/host-contacts.env` privately, using this
format with your actual details (one line):

```dotenv
HOST_CONTACTS_JSON='[{"name":"Host","phone":"+61400000000","phoneDisplay":"0400 000 000","email":"host@example.com"}]'
```

Add this under your existing `services.wedding` configuration, alongside
`environment`:

```yaml
    env_file:
      - ./secrets/host-contacts.env
```

Keep the file out of Git and restrict its host permissions (`chmod 600
./secrets/host-contacts.env`). Recreate the wedding service after changing it.
API responses containing these details use `Cache-Control: no-store`.

## Create one Test Guest

Run these on the Docker host. Use the actual container name from `docker ps`:

```sh
docker ps --format 'table {{.Names}}\t{{.Image}}'
CONTAINER='YOUR-CONTAINER-NAME'

docker exec -e PUBLIC_BASE_URL=https://invite.sebmg.com/ "$CONTAINER" \
  node /app/dist-server/cli.js create-test --links /data/private/test-guest-link.csv

docker exec "$CONTAINER" cat /data/private/test-guest-link.csv
```

The last command shows a private URL like `https://invite.sebmg.com/#invite=...`.
Open that **generated** URL (do not type the ellipsis). It grants access only to
**Test Guest**, with one named attendee and no plus-one. Keep the link file private;
do not commit it, paste it into an issue, or share it publicly. There is no fixed
demo token in the source or image. The key `test-guest` is an owner identifier and
is not accepted as public authorization.

The command refuses to overwrite its output or silently replace an existing Test
Guest. If Test Guest already exists and its original link is lost, replace the
link while preserving replies:

```sh
docker exec -e PUBLIC_BASE_URL=https://invite.sebmg.com/ "$CONTAINER" \
  node /app/dist-server/cli.js rotate test-guest --links /data/private/test-guest-link-replacement.csv
docker exec "$CONTAINER" cat /data/private/test-guest-link-replacement.csv
```

Use a fresh output filename for each rotation. The old link is invalid immediately.

## Verify saving

1. Open the generated link, open the envelope, and go to RSVP. It should say
   **Dear Test Guest** on the envelope and **Invitation for Test Guest** in RSVP.
   The token disappears from the address bar. Validation happens before displaying
   the envelope; invalid, expired, revoked, or missing links show Matt and Sarah's
   an error message instead, without any contact details.
2. Choose acceptance or decline, optionally enter dietary requirements and notes,
   and select **Save RSVP**. Wait for **Your RSVP is saved. Thank you!**
3. Reload and reopen the envelope, or reopen the original generated link. The
   saved choices should load from SQLite. Change them and select **Update RSVP**
   to check updates.
4. Open the bare site in a separate private browser session. It should ask for a
   personal invitation link, not show an editable public guest form.

To inspect stored data directly, make a private CSV export:

```sh
docker exec "$CONTAINER" node /app/dist-server/cli.js export /data/private/rsvp-check.csv
docker cp "$CONTAINER":/data/private/rsvp-check.csv ./rsvp-check.csv
```

Use a fresh filename if the export exists. The CSV includes all invitations, so
keep it private as real guests are added. Do not delete the database to reset a
test. Revoke the test link when finished:

```sh
docker exec "$CONTAINER" node /app/dist-server/cli.js revoke test-guest
```

Revocation leaves its response in the owner export but blocks reads and writes
using that link. Rotating a revoked invitation reactivates it.

## In-person and livestream invitations

Invitations now have an `invited_in_person` flag. Existing databases upgrade
automatically and keep **all current invitations in-person**, preserving their
links and saved replies. Back up the existing database before upgrading the image.

New CSV imports can include a sixth column:

```csv
invitation_key,invitation_label,guest_name,is_plus_one,expires_at,invited_in_person
alex-jamie,Alex and Jamie,Alex Example,false,,true
alex-jamie,Alex and Jamie,Jamie Example,false,,true
online-family,Online Family,Online Test Guest,false,,false
```

Use `true` for RSVP plus livestream access, or `false` for livestream access
without RSVP. Every row in a household must use the same flag. Legacy five-column
CSVs still work and default to in-person. The new column requires an explicit
`true` or `false`; an empty value is rejected.

Import with the existing private CLI. To change an existing invitation without
replacing its link or deleting any reply:

```sh
docker exec "$CONTAINER" node /app/dist-server/cli.js set-in-person INVITATION-KEY false
```

Set it back to `true` to restore RSVP access. The API enforces this permission for
every write; changing the page or posting a forged flag cannot enable RSVP.
All invitation types still require a valid personal link to view the page.

The livestream defaults to `dCiPqnHOGIs`, scheduled for **Tuesday, 2 February 2027
at 3:30 pm Sydney time (AEDT / UTC+11)**. Change either value in the wedding
container's environment, then recreate the service; no image rebuild is needed:

```yaml
    environment:
      YOUTUBE_LIVESTREAM_VIDEO_ID: "dCiPqnHOGIs"
      LIVESTREAM_STARTS_AT: "2027-02-02T15:30:00+11:00"
```

The livestream section displays the date and start time in each viewer's device
timezone, labels that timezone, and keeps the Sydney date/time as a reference.
For this broadcast, viewers in the Philippines see **12:30 pm on 2 February**;
UK viewers see **4:30 am on 2 February**. The ceremony time in that section is
also converted locally. The original timestamp retains its explicit offset;
do not replace it with a timezone-free date or a viewer-specific time.

Add these alongside the existing environment settings. Configure the YouTube
stream to allow embedding. The page loads the player only after **Load
livestream** is selected, does not autoplay, and pauses optional background
music when the player or YouTube fallback is opened. The iframe sends only the
site origin as its referrer (never the invitation token), as required for
[YouTube player identification](https://developers.google.com/youtube/iframe_api_reference#onError).
Video comes directly from YouTube to the guest's browser; the homelab does not
proxy video traffic. Before the broadcast starts, YouTube controls the waiting
screen. The site displays the scheduled time, not an inferred live status.

## Security behavior

- Each link contains a random 256-bit token; only its hash is stored in SQLite.
  New links use a URL fragment, keeping the secret out of the initial HTTP request
  and access logs. Legacy `?invite=` links still work.
- The frontend removes the secret from the visible URL before rendering. It uses
  memory and this tab's session storage for reloads, not local storage. With
  storage disabled, reopen the original link after refreshing.
- The frontend sends tokens only in bearer headers to fixed same-origin API
  endpoints, without cookies, redirects, referrers, or cached RSVP responses. No
  tokens or guest list are embedded in the public bundle. A forwarded link still
  grants that invitation's access until revoked or replaced.
- The server derives ownership from the token and requires exactly the permitted
  guests. Named guests cannot be renamed. IDs, attendance, input limits, and
  plus-one names are validated before any database write.
- Saving requires an explicit button press. Revision checks prevent older forms
  overwriting newer answers. Network errors retain edits on screen; success is
  shown only after SQLite commits the reply.
- Rate limits, revocation, optional expiry/deadline, request size limits,
  parameterized SQL, and private administration remain enforced. There is no
  public signup, guest-list export, or administration endpoint.
- Retain Cloudflare HTTPS, bypass caching for `/api/*`, update the host/container,
  and back up the persistent SQLite database with the private backup command.

Deployment and live test-guest creation happen when you run these host commands;
the development machine does not need SSH access.
