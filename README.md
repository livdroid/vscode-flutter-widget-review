# Flutter widget review for VS Code

Open a Dart file and run **Flutter Widget Review: Review Flutter widgets in this file** from the command palette. You can also use the editor context menu or the review view in the Explorer.

The review checks widget composition, state and rebuilds, repeated work in `build()`, scrolling constraints, painting, resource lifecycle, Dart idioms and accessible interactions.

- **Small screens.** Cards describe which constraints could overflow, truncate text or hide a control, then suggest an adaptation and a way to reproduce the issue. Scenarios include 320–360 logical pixels of width, short landscape windows, the keyboard and 200% text scaling.
- **Spacing.** Findings compare padding, insets and gaps between elements with the same role and link the values or tokens behind the difference.
- **Contrast.** The extension calculates the sRGB ratio for established foreground/background pairs, including Flutter foreground alpha. Unresolved theme colors and backgrounds appear in the summary. [Text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- **Performance.** Cards marked ≈ describe a reproducible interaction, the measurement to take in profile mode and a possible optimization if profiling confirms the issue. [Flutter performance guidance](https://docs.flutter.dev/perf/best-practices) · [DevTools Performance view](https://docs.flutter.dev/tools/devtools/performance)

Expand a category to inspect its cards. Select a line to highlight the code or choose **Apply suggested fix** for an undoable edit within a concrete finding’s range. A check marks a category with no detected problem. A question mark indicates missing context or an inapplicable category.

## Installation and development

1. Install VS Code 1.85 or newer on the desktop and use a trusted workspace. Install and sign in to Codex CLI or Claude Code on the machine hosting the workspace.
2. From this repository, run `npm run package` (Python 3 required). In VS Code, choose **Extensions: Install from VSIX…** and select the generated `flutter-ui-codex-0.6.0.vsix`.
3. If VS Code cannot find Codex, set `flutterUiCodex.executable` to its absolute path. On Windows, point it to `codex.exe` if your launcher is a batch file.

Press **F5** in this repository to start an Extension Development Host. Run `npm test` with Node.js 18 or newer to execute the test suite.

## Review session

The interface and review answers are in English. **Ask a question** opens a chat with the selected provider about the selected finding and keeps follow-up questions in context until you close the chat tab. The last report for each file stays in memory across tab closures and window reloads. Quitting VS Code clears the reports.

Use **Select review provider** in the view toolbar or command palette to choose **Codex** (default) or **Claude Code** for this extension. You can also change `flutterUiCodex.provider` in Settings. Set `flutterUiCodex.claudeExecutable` if Claude Code is outside PATH. Start `claude` in a terminal and use `/login` if prompted.

The selected CLI receives the review source. Requests run in a temporary directory with structured output. Codex uses a read-only sandbox and Claude Code runs with built-in tools, hooks and session persistence disabled. The extension applies proposed edits through VS Code. Existing reports retain their original provider and model when the selection changes. The model line displays the identifier or identifiers reported by the CLI. If the CLI omits the model, the panel says so. Each new chat uses the selected provider throughout its conversation. [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference)
