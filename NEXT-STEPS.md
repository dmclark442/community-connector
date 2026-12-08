# Community Connector: where we left off (Dec 8, 2026)

## Done
- The app is built and tested: `index.html` + `data/updates.js` (these two must stay together, with `updates.js` inside a folder named `data`).
- Facts spot-checked against official pages on Dec 8, 2026. Blocked sites (spartanburgcounty.gov, District 7, the Sheriff, Duke Energy, Piedmont, SC811) are labeled "Still checking".
- Neighbor tips: an "Email us" button to Therastatica@proton.me (the address is assembled by the page as a light spam guard). The owner reads tips and pastes useful ones into a Claude session.
- `UPDATE-INSTRUCTIONS.md`: the rules each update follows.

- GitHub repository `dmclark442/community-connector` created (public). The site files are in pull request #1 (branch `site/initial-upload`), waiting for the owner to merge.
- The owner works on this project from their own computer, in `D:\Claude Projects\Spartanburg`, using the Claude desktop app. GitHub stays the home of the live site.

## Decided, not started
- Hosting: GitHub Pages from `main` (owner turns it on in Settings > Pages after merging pull request #1).
- Domain: www.thespartanburgproject.com pointed at GitHub Pages (no domain email to protect). Confirm DNS values on GitHub's Pages settings screen at setup time.
- Updates: a scheduled task on Monday, Wednesday, and Friday at about 6:40 AM Eastern. Each run re-checks official sources and opens a pull request; the owner merges to publish. Notify by phone push + email. No connectors needed.
- Do one test run before relying on it.

## To resume
1. Owner: merge pull request #1, then turn on GitHub Pages (Settings > Pages > Deploy from a branch > main > / (root) > Save).
2. Owner: resolve the domain provider issue.
3. Local session: make `D:\Claude Projects\Spartanburg` a linked clone of the repository, so local work can be pushed and approved updates pulled.
4. The Monday/Wednesday/Friday scheduled task runs in the cloud (it cannot reach the owner's computer). Set it up from a cloud session if a local session cannot.
