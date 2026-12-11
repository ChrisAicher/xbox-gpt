# XboxGPT History

> **Project discontinued – December 2026**
>
> ChatGPT's native conversation history is now working again in Microsoft Edge on Xbox, making this workaround obsolete.
>
> This repository is preserved for historical and educational purposes. No further development is planned.

Restore recent ChatGPT conversations in Microsoft Edge on Xbox with a single JavaScript bookmarklet. No extensions, developer mode, external libraries or proxy server required.

## Installation

1. Open [the raw bookmarklet](https://raw.githubusercontent.com/ChrisAicher/xbox-gpt/main/bookmarklet.txt) and copy the entire line, including `javascript:`.
2. In Xbox Edge, right-click the favourites bar and select **Paste**. Alternatively, create a favourite and replace its URL with the copied code.
3. Sign in at https://chatgpt.com/ and click the favourite.
4. Click the favourite again or choose **Close** to dismiss the history panel.

## Features

- Recent conversations sorted by last update.
- Live title search and regular / Work chat filters.
- Manual refresh and current conversation highlighting.
- All processing happens locally in the signed-in browser; no credential extraction or external data transmission.

## How it works

The bookmarklet loads `/_root.data` as a same-origin iframe and reads the resulting document. It extracts conversation UUIDs, titles and timestamps from the streamed route response, deduplicates entries and constructs links through DOM APIs. It does not evaluate the response as code.

## Compatibility and limitations

The original v2.0 prototype was successfully tested on Xbox One S. This repository version adds an origin check and a parser correction that have not yet been retested on Xbox. The route and serialisation format are undocumented and may change. The parser and category assignment are heuristic. Only records supplied by the route are displayed, not the entire account history. If browser access is denied, the bookmarklet fails.

## Development

Edit `history.js` and run `python build.py` (Python 3.10+) to regenerate `bookmarklet.txt`. No dependencies required. Use `node --check history.js` for syntax validation.

## Licence

[The Unlicense](LICENSE). Do whatever you want with this software: use it, modify it, share it, sell it or improve it. No permission or attribution required. Provided without warranty.

Unofficial independent project, not affiliated with OpenAI or Microsoft. No claim of worldwide priority.
