import { type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/index';
import { buttonVariants } from './buttonVariants';

export function AnchorButton({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<'a'> & VariantProps<typeof buttonVariants>) {
  return (
    <a
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
