import assert from 'node:assert/strict';
import { readFile, readdir, realpath } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import test from 'node:test';

for (const name of ['accessibility', 'core-web-vitals', 'seo']) {
  test(`both project agents can load the ${name} guide and its local references`, async () => {
    const root = resolve('.agents/skills', name);
    assert.equal(await realpath(resolve('.claude/skills', name)), await realpath(root));
    const guide = await readFile(resolve(root, 'SKILL.md'), 'utf8');
    assert.ok(guide.startsWith(`---\nname: ${name}\ndescription: `));
    assert.match(await readFile(resolve(root, 'LICENSE'), 'utf8'), /MIT License/);
    for (const entry of await readdir(root, { recursive: true })) {
      if (!entry.endsWith('.md')) continue;
      const file = resolve(root, entry);
      const text = await readFile(file, 'utf8');
      for (const [, link] of text.matchAll(/\]\(([^)]+)\)/g)) {
        if (link.startsWith('#') || /^https?:/.test(link)) continue;
        await realpath(resolve(dirname(file), link.split('#')[0]));
      }
    }
  });
}
