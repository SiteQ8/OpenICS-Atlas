# Contributing to OpenICS-Atlas

Everything the page shows is in `docs/data.js`.

## A new protocol

Add it to `PLATES`:

```javascript
{
  id: 'profinet', name: 'PROFINET', port: '...', used: 'Factory lines',
  about: 'Two or three sentences.',
  signin: '...', crypto: '...', safer: '...',
  todo: ['Four steps that protect it'],
  attacks: ['Name, year: what happened'],
  flaws: [['CVE-...', 'Product: what goes wrong']],
  counts: { DE: 40, US: 25 }
}
```

- Name your source for every port, attack and CVE in the pull request. A CVE belongs on a plate only when the product speaks that protocol.
- The counts are samples. Do not add counts taken from a real scan.

## A new check

Add it to its list in `CHECKLISTS`: one sentence that says what to do. Start from the standard named in the list, and say so in the pull request when the check goes further.

## Before you send it

Open the page and go through its four parts, on a wide window and on a narrow one.
