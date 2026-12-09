# Flutter widget review for VS Code

Open a Dart file and run **Flutter Widget Review with Codex: Review Flutter widgets in this file** from the command palette. You can also use the editor context menu or the review view in the Explorer.

The review checks widget composition, state and rebuilds, repeated work in `build()`, scrolling constraints, painting, resource lifecycle, Dart idioms and accessible interactions.

- **Small screens.** Cards describe which constraints could overflow, truncate text or hide a control, then suggest an adaptation and a way to reproduce the issue. Scenarios include 320–360 logical pixels of width, short landscape windows, the keyboard and 200% text scaling.
- **Spacing.** Findings compare padding, insets and gaps between elements with the same role and link the values or tokens behind the difference.
- **Contrast.** The extension calculates the sRGB ratio for established foreground/background pairs, including Flutter foreground alpha. Unresolved theme colors and backgrounds appear in the summary. [Text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- **Performance.** Cards marked ≈ describe a reproducible interaction, the measurement to take in profile mode and a possible optimization if profiling confirms the issue. [Flutter performance guidance](https://docs.flutter.dev/perf/best-practices) · [DevTools Performance view](https://docs.flutter.dev/tools/devtools/performance)

Expand a category to inspect its cards. Select a line to highlight the code or choose **Apply with Codex** for an undoable edit within a concrete finding’s range. A check marks a category with no detected problem. A question mark indicates missing context or an inapplicable category.

## Installation and development

1. Install VS Code 1.85 or newer on the desktop and use a trusted workspace. Install Codex CLI on the machine hosting the workspace, then authenticate with `codex login`.
2. From this repository, run `npm run package` (Python 3 required). In VS Code, choose **Extensions: Install from VSIX…** and select the generated `flutter-ui-codex-0.5.0.vsix`.
3. If VS Code cannot find Codex, set `flutterUiCodex.executable` to its absolute path. On Windows, point it to `codex.exe` if your launcher is a batch file.

Press **F5** in this repository to start an Extension Development Host. Run `npm test` with Node.js 18 or newer to execute the test suite.

## Review session

The interface and review answers are in English. **Ask a question** opens a chat about the selected finding and keeps follow-up questions in context until you close the chat tab. The last report for each file stays in memory across tab closures and window reloads. Quitting VS Code clears the reports.

Codex CLI receives the source being reviewed and uses your signed-in account. The extension requests structured output in an ephemeral, read-only CLI session. It sets neither a model nor a reasoning effort and invokes the CLI with `--ignore-user-config`. The CLI version determines its defaults.
