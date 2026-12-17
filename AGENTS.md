# mctl-web

Follow the workspace development rules.

Active canonical plan: [Site onboarding](docs/plans/site-onboarding-review.md).
Keep live acceptance evidence and remaining launch gates in that document.

Active content initiative: [Search content research and implementation queue](docs/plans/search-content-2026-11.md). Keep evidence, priorities and release outcomes there.

Active shell initiative: [Public shell](docs/plans/public-shell.md). One bar, one footer, and a first screen that fits 1728×1117 on mctl.ai, tg, alice, gm, and academy.

Latest SEO session handoff: [2026-11-06 report and Claude restart context](docs/handoffs/seo-session-2026-11-06.md). The linked content plan remains the canonical backlog.

## Preview rotation

For owner-requested mctl-web previews in the admins workspace, keep a rolling pair.
List previews before deploying and use a free slot when available. If both slots
are occupied by mctl-web, keep the newer preview for comparison and retire the
oldest by created_at (UTC) before deploying. Report the retiring URL and the
replacement URL. Recheck the IDs immediately before deletion, wait for removal
and verify capacity. Never delete a different service, touch production or
remove the only working preview. If the inventory is ambiguous, stop rotation.
Verify the replacement is ready, serves the requested revision and returns its
own social card before sharing it. If a rollout stalls, check its existing
release before starting another one.
