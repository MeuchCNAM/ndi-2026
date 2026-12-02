// Commit messages and PR titles: `type(scope): summary`, conventional commits.
// The scope is the area touched (`feat(scores): …`); optional, so a one-line
// fix during the night doesn't fight the hook. PRs are squash-merged, so the
// PR title is what lands on main; the issue is linked from the PR body.
const config = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', ['feat', 'fix', 'chore', 'refactor', 'test', 'docs']],
    'scope-case': [0],
    'subject-case': [0],
    'header-max-length': [2, 'always', 100],
    'body-max-line-length': [0],
    'footer-max-line-length': [0],
  },
}

export default config
