import { readdir, readFile, writeFile, mkdir } from 'fs/promises';
import { join, basename } from 'path';

const ICONS_DIR = './icons';
const OUT_DIR = './packages/myicons-react/src/icons';

function toPascalCase(str) {
  return str.replace(/(^\w|-\w)/g, (match) => match.replace('-', '').toUpperCase());
}

function svgToReactComponent(name, svgContent) {
  const innerSVG = svgContent
    .replace(/<svg[^>]*>/, '')
    .replace(/<\/svg>/, '')
    .trim();

  return `import React, { forwardRef } from 'react';
import Icon, { IconProps } from '../Icon';

const ${name} = forwardRef<SVGSVGElement, IconProps>((props, ref) => (
  <Icon ref={ref} {...props}>
    ${innerSVG}
  </Icon>
));

${name}.displayName = '${name}';

export default ${name};
`;
}

async function build() {
  const files = await readdir(ICONS_DIR);
  const svgFiles = files.filter((f) => f.endsWith('.svg'));

  await mkdir(OUT_DIR, { recursive: true });

  const exports = [];

  for (const file of svgFiles) {
    const svgContent = await readFile(join(ICONS_DIR, file), 'utf-8');
    const componentName = toPascalCase(basename(file, '.svg'));
    const component = svgToReactComponent(componentName, svgContent);

    await writeFile(join(OUT_DIR, `${componentName}.tsx`), component);
    exports.push(`export { default as ${componentName} } from './icons/${componentName}';`);

    console.log(`Built: ${componentName}`);
  }

  exports.push(`export type { IconProps } from './Icon';`);
  await writeFile('./packages/myicons-react/src/index.ts', exports.join('\n') + '\n');
  console.log('\nDone! index.ts updated.');
}

build().catch(console.error);
