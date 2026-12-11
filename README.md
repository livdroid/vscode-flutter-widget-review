<p align="center">
  <img src="icon.png" alt="" width="80" height="80">
</p>

# Flutter Widget Review

Review a Dart file for widget composition, rebuilds, resource ownership, layout, spacing and accessibility. Compact-layout warnings include a device scenario. Color contrast is calculated locally for foreground and background colors the review can resolve.

**[Download the latest VSIX](https://github.com/livdroid/vscode-flutter-widget-review/releases/latest/download/flutter-ui-codex.vsix)**

## Quick start

1. For GitHub Copilot, use VS Code 1.90+ with Copilot enabled and sign in to GitHub. For Codex or Claude Code, use VS Code 1.85+ and sign in to the corresponding CLI on the machine hosting the workspace.
2. Download the VSIX above. In VS Code, run **Extensions: Install from VSIX…** and select the downloaded file.
3. Open a trusted workspace. In the review view, use **Select review provider** to choose Codex, Claude Code or GitHub Copilot.

Open a Dart file and run **Review Flutter widgets in this file**. Click a finding to highlight its lines, use **Ask a question** to discuss it or **Apply suggested fix** to edit the passage. The selected provider receives the current buffer, including unsaved edits. Performance hypotheses include a scenario to measure in the [Flutter DevTools Performance view](https://docs.flutter.dev/tools/devtools/performance). A successful edit marks its card **✓ Fix applied** and keeps the review open. Run a fresh review to reassess the code. Reports stay in memory until you quit VS Code.

Use **Select review model** in the review view toolbar to choose a model for the current provider. Codex and Claude also accept an exact model ID. Copilot lists models available to your VS Code account. Each provider remembers its selection for reviews, fixes and chat. Choose **Provider default** to reset a CLI or Copilot selection. The report displays the model used when the provider reports it.

Choose **Switch provider** inside an open chat or **Select review provider** in the review view. The next request uses the new provider. In a chat, it receives the finding and conversation so far. A reply already in progress finishes with its original provider unless you choose **Cancel reply**.

## Example review

Open [settings_screen.dart](examples/settings_screen.dart), a deliberately flawed 100-line settings screen, and review it. To run it in a Flutter app, use it as `lib/main.dart`.

**The toggle overflows a narrow screen.** The label, gap, button and padding need 404 logical pixels. The card highlights the row and suggests stacking the controls when the available width is smaller.

![The small-screen finding highlights the fixed widths in the settings row.](docs/screenshots/compact.png)

<details>
<summary>The account label is hard to read</summary>

The 14-pixel gray text on white has a measured contrast ratio of 2.84:1, below the 4.5:1 threshold for ordinary text.

![Color contrast card displaying foreground, background and the calculated ratio.](docs/screenshots/contrast.png)

</details>

<details>
<summary>Peer labels start at different positions</summary>

Account uses a 16-pixel horizontal inset and Language uses 5. The card links the padding that shifts otherwise equivalent labels.

![Padding and margin finding comparing two settings labels.](docs/screenshots/spacing.png)

</details>

## Token usage

Across three initial Codex reviews of the same 100-line example file, the mean was **15,975 tokens per review**. The CLI reported an average of 14,915 input tokens (including 8,363 cached) and 1,060 output tokens. These measurements cover the initial review only. Model, cache reuse and findings affect usage. Usage with Claude Code and GitHub Copilot has not been measured.

## Development

To build the VSIX from source, run `npm run package` (Python 3 required). Press **F5** to launch the extension in a development window. Run `npm test` with Node.js 18+ to run its tests.

Every push to the `release` branch runs the tests and publishes the same VSIX to GitHub Releases and the VS Code Marketplace. The package uses the major and minor version from `package.json` and the workflow run number as its patch version. Marketplace Trusted Publishing authorizes `release.yml` for this repository under the `livdroid` publisher.
