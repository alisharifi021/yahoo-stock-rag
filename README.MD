# Yahoo Finance Stock RAG Demo

This project retrieves historical Yahoo Finance prices, displays a candlestick chart, and uses Codex to answer questions from the saved data.

## Run the demo

Open a PowerShell terminal in this project folder and run:

```powershell
npm.cmd ci
node index.js MSFT 2026-11-02 2026-11-07
Invoke-Item .\chart.html
```

In the browser, click **Choose File** and select `prices.json`.

## Ask a question

With the Codex CLI installed, signed in, and available as `codex`, run:

```powershell
node ask.js "Which day had the highest closing price?" | codex exec --skip-git-repo-check --sandbox read-only --ephemeral -
```

The chart runs in the browser and the AI answer appears in the terminal.