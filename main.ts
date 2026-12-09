import { mkdirSync, writeFileSync } from 'node:fs';

// The em dash supplies the pause before the router/login punchline.
const line = "The Wi-Fi password is taped under the router — the only device in the house that can't log in.";
if (line.trim().length === 0) {
  throw new Error('Line must not be empty after trimming.');
}
if ([...line].length > 140) {
  throw new Error('Line must not exceed 140 characters.');
}
if (line.includes('\n')) {
  throw new Error('Line must be a single line.');
}
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line, 'utf8');
console.log(`Wrote ${[...line].length} characters to /output/entry.txt`);
// Revised once: the Wi-Fi punchline stands.
