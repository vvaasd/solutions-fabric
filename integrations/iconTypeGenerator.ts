import fs from 'node:fs';

export const iconTypeGenerator = () => ({
  name: 'icon-type-generator',
  hooks: {
    'astro:config:setup': () => {
      const svgDir = './src/assets/svg';
      if (!fs.existsSync(svgDir)) return;

      const files = fs
        .readdirSync(svgDir)
        .filter((file) => file.endsWith('.svg'))
        .map((file) => `'${file.replace('.svg', '')}'`);

      const content = `// Данный файл генерируется автоматически при сборке или запуске в режиме разработке\nexport type IconName = ${files.join(' | ') || 'string'};\n`;

      fs.writeFileSync('./src/types/iconName.ts', content);
    },
  },
});
