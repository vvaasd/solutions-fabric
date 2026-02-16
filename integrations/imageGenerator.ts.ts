import fs from 'node:fs';
import path from 'path';
import type { AstroIntegration } from 'astro';

type ImageGeneratorOptions = {
  imageDir?: string;
  outputPath?: string;
  typesPath?: string;
  supportedExtensions?: string[];
};

export function imageGenerator(
  options: ImageGeneratorOptions = {}
): AstroIntegration {
  const {
    imageDir = './src/assets/images',
    outputPath = './src/const/images.ts',
    supportedExtensions = ['.webp', '.jpg', '.jpeg', '.png', '.avif'],
  } = options;

  const collectImages = (
    dir: string,
    baseDir: string = dir
  ): Map<string, string> => {
    const images = new Map<string, string>();

    if (!fs.existsSync(dir)) {
      console.warn(`[image-generator] Directory not found: ${dir}`);
      return images;
    }

    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        // Рекурсивно обрабатываем подпапки
        const subImages = collectImages(fullPath, baseDir);
        subImages.forEach((value, key) => images.set(key, value));
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (supportedExtensions.includes(ext)) {
          // Имя без расширения
          const nameWithoutExt = path.basename(entry.name, ext);

          // Относительный путь от baseDir
          const relativePath = path.relative(baseDir, fullPath);

          // Ключ: если в подпапке, добавляем префикс
          // team/member-1.webp -> teamMember1
          const dirName = path.dirname(relativePath);
          const key =
            dirName !== '.'
              ? `${dirName.replace(/[/\\]/g, '')}${capitalize(nameWithoutExt)}`
              : nameWithoutExt;

          // Путь для импорта (относительно src)
          const importPath = fullPath
            .replace(/\\/g, '/')
            .replace('./src/', '@/');

          images.set(key, importPath);
        }
      }
    }

    return images;
  };

  const capitalize = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const toCamelCase = (str: string): string => {
    return str.replace(/[-_](\w)/g, (_, c) => c.toUpperCase());
  };

  const generateFiles = () => {
    const images = collectImages(imageDir);

    if (images.size === 0) {
      console.warn('[image-generator] No images found');
      return;
    }

    // Генерация lib/images.ts
    const imports = Array.from(images.entries())
      .map(([name, importPath]) => {
        const camelName = toCamelCase(name);
        return `import ${camelName} from '${importPath}';`;
      })
      .join('\n');

    const exports = Array.from(images.entries())
      .map(([name]) => {
        const camelName = toCamelCase(name);
        return `  '${name}': ${camelName},`;
      })
      .join('\n');

    const imagesFileContent = `// Данный файл генерируется автоматически при сборке или запуске в режиме разработки
${imports}

export const IMAGES = {
${exports}
} as const;
`;

    // Создаем директории если не существуют
    const outputDir = path.dirname(outputPath);

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Записываем файлы
    fs.writeFileSync(outputPath, imagesFileContent);

    console.log(`[image-generator] ✅ Generated ${images.size} images`);
    console.log(`[image-generator] 📝 ${outputPath}`);
  };

  return {
    name: 'image-generator',
    hooks: {
      'astro:config:setup': () => {
        generateFiles();
      },
      'astro:server:setup': ({ server }) => {
        // Регенерация при изменении файлов в dev режиме
        server.watcher.on('add', (filePath) => {
          if (
            filePath.includes('assets/images') &&
            supportedExtensions.some((ext) => filePath.endsWith(ext))
          ) {
            console.log('[image-generator] 🔄 Image added, regenerating...');
            generateFiles();
          }
        });

        server.watcher.on('unlink', (filePath) => {
          if (
            filePath.includes('assets/images') &&
            supportedExtensions.some((ext) => filePath.endsWith(ext))
          ) {
            console.log('[image-generator] 🔄 Image removed, regenerating...');
            generateFiles();
          }
        });
      },
    },
  };
}
