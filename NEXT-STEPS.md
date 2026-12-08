# Community Connector: where we left off (Dec 8, 2026)

## Done
- The app is built and tested: `index.html` + `data/updates.js` (these two must stay together, with `updates.js` inside a folder named `data`).
- Facts spot-checked against official pages on Dec 8, 2026. Blocked sites (spartanburgcounty.gov, District 7, the Sheriff, Duke Energy, Piedmont, SC811) are labeled "Still checking".
- Neighbor tips: an "Email us" button to Therastatica@proton.me (the address is assembled by the page as a light spam guard). The owner reads tips and pastes useful ones into a Claude session.
- `UPDATE-INSTRUCTIONS.md`: the rules each update follows.

## Decided, not started
- Hosting: GitHub Pages, from a public repository `dmclark442/community-connector`.
- Domain: www.thespartanburgproject.com pointed at GitHub Pages (no domain email to protect). Confirm DNS values on GitHub's Pages settings screen at setup time.
- Updates: a scheduled task on Monday, Wednesday, and Friday at about 6:40 AM Eastern. Each run re-checks official sources and opens a pull request; the owner merges to publish. Notify by phone push + email. No connectors needed.
- Do one test run before relying on it.

## To resume
1. Owner: resolve the domain provider issue.
2. Owner: create the empty public repository at github.com/new (name `community-connector`, tick "Add a README file").
3. Start a Claude session, attach these files, and say: "Continue Community Connector setup from NEXT-STEPS.md."
