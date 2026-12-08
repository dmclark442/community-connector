# Community Connector: where we left off (Dec 8, 2026)

## Done
- The app is built and tested: `index.html` + `data/updates.js` (these two must stay together, with `updates.js` inside a folder named `data`).
- Facts spot-checked against official pages on Dec 8, 2026. Blocked sites (spartanburgcounty.gov, District 7, the Sheriff, Duke Energy, Piedmont, SC811) are labeled "Still checking".
- Neighbor tips: an "Email us" button to Therastatica@proton.me (the address is assembled by the page as a light spam guard). The owner reads tips and pastes useful ones into a Claude session.
- `UPDATE-INSTRUCTIONS.md`: the rules each update follows.
- GitHub repository `dmclark442/community-connector` (public). The site files were merged into `main` (pull request #1).
- The owner works on this project from their own computer, in `D:\Claude Projects\Spartanburg` (a linked clone of the repository), using the Claude desktop app. GitHub stays the home of the live site.
- GitHub Pages is on, deploying from `main` / root. Live at https://dmclark442.github.io/community-connector/
- Scheduled updates: a cloud scheduled task, "Community Connector update (Mon/Wed/Fri)", runs Monday, Wednesday, and Friday at 6:40 AM Eastern (cron `40 11 * * 1,3,5` UTC), with no connectors. Each run follows `UPDATE-INSTRUCTIONS.md` and opens an `update/YYYY-MM-DD` pull request; it never merges. Manage it at https://claude.ai/code/routines
- Test run done on Dec 8, 2026: it opened pull request #2 ("Quiet day") and followed the format and rules.

## Open
- Pull request #2 (test run): the owner reviews and merges. It flagged that the Spartanburg Water outage page and SSSD Commission page returned "page not found" (the addresses may have changed), and that the meeting portal lists Dec 14 City Council three times.
- Domain: www.thespartanburgproject.com is not connected yet (domain provider issue). When it is resolved, add the domain in Settings > Pages > Custom domain, make the DNS entries GitHub shows, then tick "Enforce HTTPS". Do not fill in the custom domain before DNS is ready.
- Daylight saving time: cloud schedules run in UTC, so from March 14, 2027 the runs land at 7:40 AM Eastern. Change the cron to `40 10 * * 1,3,5` then if 6:40 AM still matters.

## Notes for Claude sessions
- GitHub settings changes go through the owner's Brave browser (Claude in Chrome), where they are signed in to GitHub. The built-in browser pane is not signed in.
- `git push` from the local folder works through the stored Git sign-in. The `gh` command is not installed.
- `Spartanburg-community-connector.zip` stays in the local folder only and is excluded from git.
