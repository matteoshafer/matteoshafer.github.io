# Project card agent

Runs daily from `.github/workflows/update-projects.yml`, or on demand from the Actions tab.

1. Lists public repos and finds any pushed since they were last reviewed.
2. Removes or updates card links that no longer work.
3. Asks Claude to draft a card for each changed repo.
4. Pushes the changes to a branch and opens an issue with a link to create the pull request.
   Nothing is published until you merge it.

While that issue is open, later runs wait. Merging closes it; closing it yourself rejects the changes.
Private repos are never read.

**Setup:** add an Anthropic API key as a repository secret named `ANTHROPIC_API_KEY`.

**`config.json`**
- `lockedRepos`: cards the agent must not change.
- `ignoredRepos`: repos that should never get a card.
- `baseline`: repos not pushed since this time are treated as already reviewed.

New cards are added at the end of `src/data/projects.json`. Order and `featured` are yours to set.
