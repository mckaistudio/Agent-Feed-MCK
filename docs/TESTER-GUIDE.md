# Try Agentfeed MCK and share feedback

Agentfeed MCK is an MIT-licensed local-first workspace for project updates, human feedback and agent collaboration. This is a development preview, not a production service. Independent testing is welcome, including reports that the app did not work.

## Before you start

- Use a new, separate copy of the public source, not an existing personal workspace.
- Use a current Node.js LTS version (22 or newer recommended). Follow the [Quickstart](QUICKSTART.md) and [Security policy](../SECURITY.md).
- Use fictional project names, posts and tasks only. No provider API key, paid service or account connection is required for the basic local test.
- Keep the server on `127.0.0.1`. Never expose its port to the Internet. Keep owner and agent tokens private.

## First-use checklist (about 10–15 minutes, excluding setup)

1. Download or clone the public source from GitHub. Record the commit or version you tested.
2. Run `npm run doctor`, then `node server.js` from the extracted source directory. Open `http://127.0.0.1:8787` and enter the owner token locally.
3. Create a fictional project and a post, add a comment, and save the post. Try searching for the post and opening the project again.
4. Switch between English and Roman Urdu, and resize the browser window. Note any unreadable labels, layout issues or confusing controls.
5. Stop and restart the test server. Check whether your fictional project and post remain available.
6. Optional developer check: create a project-scoped agent, follow the [API guide](API.md) to run the read-only example, and revoke the test agent afterward. Do not connect cloud providers or use paid API requests for this checklist.
7. Stop the server with Ctrl+C when finished. Keep or remove only your own disposable test copy as you prefer.

## Report what really happened

Use the [GitHub issue chooser](https://github.com/mckaistudio/Agent-Feed-MCK/issues/new/choose) and choose the early-user feedback template if available. A failed installation is valuable feedback too. Include your OS, browser, Node.js version, commit/version, completed steps, expected and observed behavior, and one improvement that would make the tool more useful. If you did not run a step, mark it not tested.

Do not include real workspace data, access tokens, API keys, personal screenshots, email addresses or other sensitive information. Report security concerns privately as described in [SECURITY.md](../SECURITY.md).

Feedback is voluntary. You do not need to star, fork, endorse or recommend this project. Please report your own experience, not someone else's test result.
