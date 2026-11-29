# Helpdesk — an Open RAP Runtime demo

A helpdesk written as a **RAP business object** (CDS, behavior definition, ABAP behavior pool,
access controls, authorization object, in abapGit format) and run **without an SAP system** by
[Open RAP Runtime](https://github.com/ClementRingot/Open-RAP-Runtime): OData V4, the managed RAP
runtime with the transpiled ABAP, an OpenUI5 List Report / Object Page, and an MCP server that
lets Claude work on the tickets **as the signed-in user**.

What it shows:

| Feature | Where |
|---|---|
| Late numbering: ticket numbers drawn on save from a number range (`00001001`…), comments numbered per ticket | `zhd_r_ticket.bdef.asbdef`, `adjust_numbers` in the behavior pool, `rapt/number-ranges.json` |
| Instance actions with feature control: *Take Over*, *Resolve* (with a parameter), *Reopen*, *Close* | behavior pool, `get_instance_features` |
| Authorizations: requester / agent of a team / manager, `AUTHORITY-CHECK` on `ZAO_HDTKT` (team from a claim of the token) | `rapt/authorizations.json`, `get_instance_authorizations` |
| Access controls (DCL): a requester sees their tickets, an agent the tickets of their team | `zhd_r_ticket.dcls.asdcls`, `zhd_r_comment.dcls.asdcls` |
| Validations and determinations with messages on the fields; the team derived from the category | behavior pool, message class `ZHD_TICKET` |
| Elements of to-one associations (names, criticality), value helps, joins with `GROUP BY` / `COUNT(*)` | `zhd_r_ticket.ddls.asddls`, `zhd_c_ticketstats.ddls.asddls` |
| MCP server behind OAuth 2.0: Claude signs the user in at the identity provider and acts with their authorizations | `rapt/mcp.json`, `/mcp` |

The sources stay importable into an SAP system with abapGit.

## Run it locally

```sh
rapt dev .                        # http://localhost:8080/, every authorization (development user)
```

To try the roles locally, sign in at the development OAuth server of `rapt dev`
(`/oauth/authorize`) with the user `ALICE` and the role `ticket_requester`, `BOB` and
`ticket_agent` (start `rapt dev` with `DEV_ATTRIBUTES='{"team":["IT"]}'`), or `CAROL` and
`ticket_manager`.

## Deploy on Vercel

The deployed application is the folder `vercel/`: the build of `rapt build` (with the runtime
in `vercel/vendor/`), a Vercel Function (`vercel/api/index.mjs`) that serves the whole
application, and a nightly job that resets the demonstration data (`vercel/api/reset.mjs`).
After a change of the sources:

```sh
node scripts/build-vercel.mjs     # RAPT="node <path>/packages/compiler/dist/cli.js" without rapt on the PATH
git add vercel && git commit
```

### 1. The database (Neon)

In the Vercel project: *Storage* → *Create Database* → **Neon** (free plan), connected to the
project. It sets `DATABASE_URL`. The schema is applied and the seed data are loaded on the first
start.

### 2. The identity provider (Auth0)

Free Auth0 tenant (the steps work the same with Keycloak or another OIDC provider).

1. **Application** (*Applications* → *Create* → *Regular Web Application*), named *Helpdesk*:
   - *Allowed Callback URLs*: `https://<app>.vercel.app/auth/callback`
   - *Allowed Logout URLs*: `https://<app>.vercel.app/`
   - keep its *Client ID* and *Client Secret*.
2. **API** (*Applications* → *APIs* → *Create*): identifier `https://<app>.vercel.app/mcp`,
   signing algorithm RS256. This is the audience of the tokens of the MCP clients.
3. **Roles** (*User Management* → *Roles*): `ticket_requester`, `ticket_agent`,
   `ticket_manager`.
4. **Test users** (*User Management* → *Users*), with their *app_metadata*:

   | User | Role | app_metadata |
   |---|---|---|
   | `alice@helpdesk.demo` | `ticket_requester` | `{ "rapt_user": "ALICE" }` |
   | `bob@helpdesk.demo` | `ticket_agent` | `{ "rapt_user": "BOB", "team": "IT" }` |
   | `carol@helpdesk.demo` | `ticket_manager` | `{ "rapt_user": "CAROL" }` |

   The seed data use these names: Alice already has tickets, Bob is the agent of the IT team.
   Show their passwords on the page where you share the demo. A visitor who signs up with their
   own account is known by their e-mail; longer than 12 characters, it gets a generated ABAP
   name (`CB9980000001`…) in `CreatedBy`, unique to them.
5. **Action** (*Actions* → *Library* → *Create* → *Login / Post Login*), then add it to the
   *Login* flow. It puts the user, the roles and the team into the ID token (browser sessions)
   and the access token (MCP); anyone who signs up gets the role `ticket_requester`:

   ```js
   exports.onExecutePostLogin = async (event, api) => {
     const roles = event.authorization?.roles?.length ? event.authorization.roles : ["ticket_requester"];
     const meta = event.user.app_metadata ?? {};
     // the full identifier: Open RAP Runtime gives a unique ABAP name to the longer ones (CB…)
     const user = String(meta.rapt_user ?? event.user.email ?? event.user.user_id);
     for (const token of [api.idToken, api.accessToken]) {
       token.setCustomClaim("rapt_user", user);
       token.setCustomClaim("rapt_roles", roles);
       if (meta.team) token.setCustomClaim("team", [meta.team]);
     }
   };
   ```

6. **For Claude** (MCP clients register themselves):
   - *Settings* → *Advanced*: enable *OIDC Dynamic Application Registration*, and the
     *Resource Parameter Compatibility Profile* (the `resource` parameter of the MCP clients
     becomes the audience). Set the *Default Audience* (*Settings* → *General*) to
     `https://<app>.vercel.app/mcp` as well.
   - The applications Claude registers are third-party applications: promote the connections
     they use to the domain level (`is_domain_connection: true` in the Management API, or the
     setting of the connection in the dashboard).

   The names of these settings are those of the Auth0 dashboard at the time of writing; see the
   Auth0 documentation on MCP authorization if they moved.

### 3. The Vercel project

*Add New* → *Project* → this repository, **Root Directory `vercel`**, framework *Other*. The
environment variables:

| Variable | Value |
|---|---|
| `AUTH_MODE` | `oidc` |
| `OIDC_ISSUER` | `https://<tenant>.<region>.auth0.com/` (with the final `/`) |
| `OIDC_CLIENT_ID`, `OIDC_CLIENT_SECRET` | of the Auth0 application |
| `OIDC_AUDIENCE` | `https://<app>.vercel.app/mcp` |
| `OIDC_USER_CLAIM` | `rapt_user` |
| `OIDC_ROLES_CLAIM` | `rapt_roles` |
| `OIDC_MCP_SCOPES` | `openid profile email` |
| `SESSION_SECRET` | 32 random characters or more (`openssl rand -hex 32`) |
| `CRON_SECRET` | random; Vercel sends it to the nightly reset |
| `PUBLIC_URL` | optional: `https://<app>.vercel.app/` (default: the production domain of Vercel) |
| `DATABASE_URL` | set by the Neon integration |

Deploy. The first request of an instance starts the application (a few seconds: schema, ABAP
runtime, then the theme of OpenUI5 on the first page).

### 4. Connect Claude

In Claude: *Settings* → *Connectors* → *Add custom connector* → URL
`https://<app>.vercel.app/mcp`. Claude reads
`/.well-known/oauth-protected-resource/mcp`, registers itself at Auth0 and opens the sign-in
page: sign in as Bob, then ask *"Which new tickets of my team are there? Take over the most
urgent one and tell the requester you are on it"*. The ticket, its status and the comment appear
in the UI, signed by Bob; as Alice, Claude only sees Alice's tickets.

## Content

```
src/                     RAP sources (abapGit): tables, CDS, BDEF, behavior pool, DCL, SUSO, message class
rapt/                    authorizations.json, number-ranges.json, seed.json, mcp.json
scripts/build-vercel.mjs rapt build into vercel/, with the Vercel files
vercel/                  the deployed application (generated, plus api/ and vercel.json)
```
