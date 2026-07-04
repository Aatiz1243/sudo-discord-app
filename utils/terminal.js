// utils/terminal.js
//
// v2 — dropped the box-drawing panel/certificate layer from v1. A
// hand-drawn ASCII border inside a code block was reinventing what a real
// Discord Embed already gives you free (a bordered card with a title) —
// heavier to read, especially on mobile, for no real gain. What's left
// leans on Discord's own bold/italic/blockquote markdown instead.
//
// Box-drawing survives in exactly one place: hack.js's live progress bar,
// where a monospace grid is load-bearing (the bar has to stay straight as
// it fills tick to tick). That's a deliberate exception, not a holdover.

/**
 * Escape Discord markdown special characters. Needed anywhere text we
 * didn't author gets wrapped in bold/italic/blockquote — a stray `_` or
 * `*` in someone's own message would otherwise be parsed as formatting
 * and mangle the line. A code block sidestepped this for free (Discord
 * doesn't parse markdown inside ```); plain text doesn't get that for
 * free, so this does it explicitly. Only applied to text we didn't write
 * ourselves — authored bot copy can use real markdown on purpose.
 */
export function escapeMd(text) {
  return String(text).replace(/([\\*_~`|])/g, '\\$1');
}

/**
 * Echo + result, natural style: **$sudo** <command> then a native
 * blockquote for the result — no code fence, no box. No username either:
 * message.reply() already renders a "replying to <user>: ..." preview
 * above this, so repeating the name here is redundant weight, not
 * missing context. The cap is generous (this isn't protecting a fixed
 * column grid anymore) — it's just a sanity limit against spam-length input.
 */
export function lightLine(cmdText, resultText) {
  const echoed = cmdText.length > 120 ? cmdText.slice(0, 120) + '…' : cmdText;
  return `**$sudo** ${escapeMd(echoed)}\n> ${resultText}`;
}

function repeat(ch, n) {
  return ch.repeat(Math.max(0, n));
}

/** Pip-style gauge, e.g. ▰▰▰▱▱ — compact enough to sit inline in a bold line. Also stands in for hack.js's live progress indicator now that nothing in the bot needs a monospace grid. */
export function gauge(filled, total, onChar = '▰', offChar = '▱') {
  return repeat(onChar, filled) + repeat(offChar, total - filled);
}

/**
 * Claude-Code-style action/result transcript grammar, reserved for
 * commands with real discrete steps (hack.js). Not for one-line joke
 * responses — there's no separate "action" and "result" to show there,
 * so the grammar wouldn't represent anything real.
 */
export function actionLine(text) {
  return `⏺ ${text}`;
}

export function stepLine(text, { active = false } = {}) {
  return `  ⎿ ${active ? '▸' : '✓'} ${text}`;
}

/**
 * Literal block-letter wordmark. Console-only now — lives in index.js's
 * boot banner, not in /help. A five-row ASCII logo stacked above five
 * embed fields was the exact "too formatted" problem: the first thing a
 * new, casual user sees shouldn't look like a hacker-movie splash screen.
 */
export const WORDMARK =
  '█████ █   █ ████  █████\n' +
  '█     █   █ █   █ █   █\n' +
  '█████ █   █ █   █ █   █\n' +
  '    █ █   █ █   █ █   █\n' +
  '█████ █████ ████  █████';
