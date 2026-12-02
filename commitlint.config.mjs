// Commit messages: `type(scope): summary`, conventional commits. The scope is
// the area or task touched (`feat(leaderboard): …`, `fix(T-07): …`); optional,
// so a one-line fix during the night doesn't fight the hook. We squash-merge
// task branches, so the squash commit's message is what lands on main.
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
