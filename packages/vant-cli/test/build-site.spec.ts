import { tmpdir } from 'node:os';
import { join } from 'node:path';
import fse from 'fs-extra';
import glob from 'fast-glob';
import { parseSync, types } from '@babel/core';
import { afterEach, beforeEach, expect, test } from '@rstest/core';

const FIXTURE = {
  'package.json': `{ "name": "fixture", "version": "1.0.0" }`,
  'vant.config.mjs': `export default { site: { title: 'fixture', logo: '' } };`,
  'src/button/demo/index.vue': `
    <script>
    import { ModernDep, getName } from 'modern-dep';
    export default { render: () => getName(new ModernDep()) };
    </script>
  `,
  'node_modules/modern-dep/index.js': `
    export class ModernDep { name = 'modern-dep'; }
    export const getName = (dep) => dep?.name;
  `,
};

// newer than the targets in .browserslistrc
const MODERN_SYNTAX = [
  'ClassProperty',
  'OptionalCallExpression',
  'OptionalMemberExpression',
];

const originalCwd = process.cwd();
let root: string;

beforeEach(() => {
  root = fse.mkdtempSync(join(tmpdir(), 'vant-cli-'));
  Object.entries(FIXTURE).forEach(([path, content]) => {
    fse.outputFileSync(join(root, path), content);
  });
  process.chdir(root);
});

afterEach(() => {
  process.chdir(originalCwd);
  fse.removeSync(root);
});

function findModernSyntax(code: string) {
  const found: string[] = [];
  const ast = parseSync(code, { configFile: false })!;
  types.traverseFast(ast, ({ type }: types.Node) => {
    if (MODERN_SYNTAX.includes(type) && !found.includes(type)) {
      found.push(type);
    }
  });
  return found;
}

test('should transpile npm dependencies when building the site', async () => {
  // import lazily, as the project root is resolved from cwd on import
  const { buildSite } = await import('../src/commands/build-site.js');
  await buildSite();

  const chunks = glob
    .sync('site-dist/**/*.js', { cwd: root, absolute: true })
    .map((path) => fse.readFileSync(path, 'utf-8'));

  expect(chunks.some((code) => code.includes('modern-dep'))).toBeTruthy();
  expect(chunks.flatMap(findModernSyntax)).toEqual([]);
}, 30000);
