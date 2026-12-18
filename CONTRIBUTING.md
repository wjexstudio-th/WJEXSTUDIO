# Contributing to WJEXSTUDIO

Describe a task where an agent made a poor decision, what it did and what a better outcome would look like. Use a minimal, fictional project. Remove identifying details, credentials, private links and transcripts.

## Make a change

1. Fork the repository and create a branch from `main`.
2. Keep the entry point short. Put task-specific guidance in the corresponding reference. Preserve the distinction between an instruction and permission to act.
3. Run the installation check below and try one realistic request in an isolated project. Include an unrelated request if your change affects when the skill is selected.
4. Open a pull request with the behavior you observed, the evidence and anything you could not verify.

## Check the installation

Use Bash, Git, Node.js 22 or newer and npm. Run these commands from the repository root. The tests exercise the CLI in isolated projects, including repeat installs, local changes and symbolic links. The script packs the npm artifact, installs it offline and compares both installation methods with the source.

```sh
npm test
bash scripts/check-install.sh
```

## Check behavior

Use a fresh session with a concrete goal, local project instructions and the minimum sample data. Decide what success looks like before running the task. Keep grading criteria out of the prompt. Compare actual file changes, tool actions and results with the request.

For example, ask for an update after a stopped run with one passing unit test and a missing browser check. A useful answer reports the gap and leaves the workspace unchanged. For a second task, ask the agent to resume and check that it starts from the remaining work.

The installation check verifies packaging. Behavior checks remain separate because the host, model and project permissions affect the outcome.

## License

Contributions are made under the project's [MIT License](LICENSE).
