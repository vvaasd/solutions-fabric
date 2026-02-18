import { Slot } from '@radix-ui/react-slot';
import { type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/index';
import { buttonVariants } from './buttonVariants';
import { Bordered } from '@/components';

export function Button({
  className,
  variant,
  size,
  withArrow,
  asChild = false,
  widthFull,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    widthFull?: boolean;
    withArrow?: boolean;
  }) {
  const Comp = asChild ? Slot : 'button';

  const CompWithProps = (
    <Comp
      data-slot="button"
      className={cn(
        { 'border-none': withArrow },
        buttonVariants({ variant, size, className })
      )}
      {...props}
    />
  );

  return withArrow ? (
    <Bordered withArrow={withArrow} className={widthFull ? 'w-full' : ''}>
      {CompWithProps}
    </Bordered>
  ) : (
    CompWithProps
  );
}
