# Open All Links — Demo Setup for Claude Code Desktop

Paste the prompt below into a new conversation in Claude Code Desktop. The reply will contain a set of links behind link text. Select one scene at a time (the lines under one Scene heading) and run Open All Links. Selecting the whole reply counts the links of every scene, so Scene 5 would not show "12 links (limit 10)".

Recording tips
- Start a new conversation so no earlier history shows on screen
- To record one scene at a time, ask for just that scene (e.g. "Scene 1 only")
- For Scene 4, enter `example.com` under Skip domains in the extension settings first
- For Scene 5, set Maximum links to 10 first

---

## Prompt to paste

Output the contents of the code block below exactly as-is, with no explanation or preamble. Do not wrap it in a code block; output it as Markdown so the links render. Do not change any link text or URLs.

```markdown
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
```
