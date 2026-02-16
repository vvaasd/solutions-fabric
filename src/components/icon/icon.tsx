import { cn } from '@/lib';
import type { IconName } from '@/types';
import type { ComponentType, SVGProps } from 'react';

const iconModules = import.meta.glob<{
  default: ComponentType<SVGProps<SVGSVGElement>>;
}>('/src/assets/svg/*.svg', {
  query: '?react',
  import: 'default',
  eager: true,
});

const ICONS = Object.entries(iconModules).reduce(
  (acc, [path, component]) => {
    const name = path.split('/').pop()?.replace('.svg', '') || '';
    acc[name] = component as unknown as ComponentType<SVGProps<SVGSVGElement>>;
    return acc;
  },
  {} as Record<string, ComponentType<SVGProps<SVGSVGElement>>>
);

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  className?: string;
};

export const Icon = ({ name, className, ...props }: IconProps) => {
  const SvgComponent = ICONS[name];

  if (!SvgComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  return <SvgComponent className={cn('size-auto', className)} {...props} />;
};
