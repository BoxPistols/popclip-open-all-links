# Open All Links — Test File

Open this file in a Markdown preview that renders links (VS Code preview, Typora, Obsidian, etc.), select a scene, and run Open All Links from PopClip.
To test in Claude Code Desktop, ask it to output the scenes below as-is, then select one scene of its reply at a time. Selecting the whole reply counts the links of every scene, so the expected results below will not match.

Settings before testing (PopClip > Actions > Open All Links > gear icon)
- Open in: Default browser
- Maximum links: 30 (change to 10 for Scene 5 only)
- Skip domains: empty (enter `example.com` for Scene 4 only)

| Scene | What to select | Expected result |
|---|---|---|
| 1 | Everything under the Scene 1 heading | 5 tabs open |
| 2 | The Scene 2 paragraph | 3 tabs open (2 plain URLs + 1 link text) |
| 3 | The Scene 3 list | 5 tabs open (duplicate React opens once, mailto is ignored) |
| 4 | The Scene 4 list | With skip domain: 2 tabs (example.com is skipped) / without: 3 tabs |
| 5 | The Scene 5 line | Limit 10: nothing opens, shows "12 links (limit 10)" / Limit 30: 12 tabs |
| 6 | The Scene 6 paragraph | Nothing opens, shows "No links found" |
| 7 | The Scene 7 list | 2 tabs open, with the full query string after `&` intact |
| 8 | The Scene 8 paragraph | Only 1 tab opens (same URL as plain text and as a link) |

Hold Shift while clicking to open the tabs in the background.

---

### Scene 1: Reference docs (link text only)
Docs I used while researching the frontend stack.
- [React documentation](https://react.dev/)
- [MUI components](https://mui.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/)
- [Get started with Storybook](https://storybook.js.org/)
- [Vite guide](https://vite.dev/)

### Scene 2: Plain URLs mixed with link text
For URL handling see https://developer.mozilla.org/en-US/docs/Web/API/URL, and for layout I followed the [Next.js docs](https://nextjs.org/docs). Performance follows the guidance at https://web.dev/.

### Scene 3: Duplicates and an email link
- [React](https://react.dev/)
- [MUI](https://mui.com/)
- [React (again)](https://react.dev/)
- [WAI (Accessibility)](https://www.w3.org/WAI/)
- [PopClip](https://www.popclip.app/)
- [Contact](mailto:hello@example.com)
- [Author on GitHub](https://github.com/BoxPistols)

### Scene 4: Includes a skipped domain
- [Internal page (should not open)](https://www.example.com/internal)
- [MDN](https://developer.mozilla.org/)
- [Author on Zenn](https://zenn.dev/ait)

### Scene 5: 12 links, over the limit
[React](https://react.dev/) / [MUI](https://mui.com/) / [TypeScript](https://www.typescriptlang.org/) / [Storybook](https://storybook.js.org/) / [Vite](https://vite.dev/) / [Next.js](https://nextjs.org/) / [MDN](https://developer.mozilla.org/) / [web.dev](https://web.dev/) / [WAI](https://www.w3.org/WAI/) / [PopClip](https://www.popclip.app/) / [GitHub](https://github.com/BoxPistols) / [Zenn](https://zenn.dev/ait)

### Scene 6: No links
This paragraph has no links. Selecting it and running the action opens nothing.

### Scene 7: URLs with query strings
- [Search MDN for URLSearchParams](https://developer.mozilla.org/en-US/search?q=URLSearchParams&locale=en-US)
- [Search GitHub for popclip](https://github.com/search?q=popclip&type=repositories)

### Scene 8: Same URL as text and as a link
The official site is https://www.popclip.app/ — you can also open it from [the PopClip website](https://www.popclip.app/).
