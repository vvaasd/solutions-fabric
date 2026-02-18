import { type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/index';
import { buttonVariants } from './buttonVariants';
import { Bordered } from '@/components';

export function AnchorButton({
  className,
  variant,
  size,
  withArrow,
  ...props
}: React.ComponentProps<'a'> &
  VariantProps<typeof buttonVariants> & { withArrow?: boolean }) {
  const comp = (
    <a
      data-slot="button"
      className={cn(
        { 'border-none': withArrow },
        buttonVariants({ variant, size, className })
      )}
      {...props}
    />
  );

  return withArrow ? <Bordered withArrow={withArrow}>{comp}</Bordered> : comp;
}
