# Local development in WSL

Use WSL 2 with Ubuntu and Node 24 (the version in `.nvmrc`). Docker, Kubernetes,
Cloudflare and a separate database installation are not needed. Node includes
SQLite. The frontend refreshes when edited, and the API restarts when its source
changes. This setup uses `data/development/rsvp.sqlite`, separate from production.

If WSL is not installed, run `wsl --install -d Ubuntu` in an administrator
PowerShell, restart if prompted, then open Ubuntu and create your Linux user.
See [Microsoft's installation guide](https://learn.microsoft.com/en-us/windows/wsl/install).

## Install the development tools

Run inside Ubuntu:

```sh
sudo apt update
sudo apt install -y git curl ca-certificates
```

Install nvm using its
[official installer](https://github.com/nvm-sh/nvm#installing-and-updating):

```sh
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.8/install.sh | bash
```

Reopen the Ubuntu terminal. Install Node after obtaining the source below.

Keep the project under `~/src`, in the Linux filesystem, for faster file watching.
See [Microsoft's filesystem guidance](https://learn.microsoft.com/en-us/windows/wsl/interop).

## Get the project

Once these development changes are pushed, clone the branch containing them:

```sh
mkdir -p ~/src
cd ~/src
git clone --branch feature/rspv https://github.com/Coolfox24/wedding-invite.git
cd wedding-invite
nvm install
nvm use
npm ci
cp deploy/development.env.example .env.development.local
```

If the changes have been merged, clone `main` instead. If already cloned, update
that checkout rather than cloning over it. Use Linux's Node/npm in WSL; do not
copy Windows `node_modules` into this checkout. Edit this WSL checkout for live
updates; editing a separate Windows checkout does not change the running site.

`.env.development.local` is ignored by Git and Docker. Neither development script
needs production credentials or the production database. Leave
`TRUST_CLOUDFLARE_PROXY=false` locally. If your shell already exports production
settings, start a clean terminal: exported variables take precedence over Node's
environment file.

## Create a local test invitation (once)

```sh
npm run dev:admin -- create-test --links private/local-test-link.csv
cat private/local-test-link.csv
```

Save the generated `http://localhost:5173/#invite=...` URL. Open that full link
to see the envelope and Test Guest's invitation. Opening `/` without a valid
invitation or existing tab session intentionally shows the invalid-link page.
The link file is ignored by Git. No invitations are created in production.

If Test Guest already exists, reuse the saved link. To replace a lost link:

```sh
npm run dev:admin -- rotate test-guest --links private/local-test-link-replacement.csv
cat private/local-test-link-replacement.csv
```

The replacement output filename must be new.

## Run the site

In the first Ubuntu terminal, from `~/src/wedding-invite`:

```sh
npm run dev:api
```

In a second Ubuntu terminal:

```sh
cd ~/src/wedding-invite
nvm use
npm run dev
```

Open the generated test invitation in your Windows browser. Vite serves the site
at `http://localhost:5173` and forwards `/api` to the local backend on port 3001.
Both services bind to loopback. WSL supports accessing Linux web servers through
[Windows localhost](https://learn.microsoft.com/en-us/windows/wsl/networking).

Change React/CSS files to see updates immediately. API source changes restart the
backend automatically. After changing `.env.development.local`, restart both
terminals. Stop either process with Ctrl+C. Replies persist in the local database
between restarts; container rebuilds and GitHub Actions are not involved.

To preview contacts in the authenticated FAQ, put `HOST_CONTACTS_JSON` in the
local environment file using the format in [RSVP setup](RSVP-SETUP.md#private-host-contact-details).
With its default `[]`, the FAQ shows the fallback message. Do not put private
contact values in `VITE_` variables.

## Checks and troubleshooting

```sh
npm run build
npm run api:build
npm run api:test
npm run rsvp:check
npm run rsvp:test
```

- If port 5173 is occupied, stop its existing process. Vite deliberately does not
  switch ports, because invitation URLs and allowed origins use 5173.
- If checking an invitation fails, make sure `dev:api` is running and that
  `http://localhost:3001/health/ready` returns `{"status":"ok"}`.
- If the public error page appears, open the complete generated invitation link,
  not the bare site address or the production invitation.
- If Windows cannot reach localhost, check WSL's localhost forwarding settings
  using the Microsoft networking guide linked above.
