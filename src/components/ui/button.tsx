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
        { 'border-none': withArrow, 'opacity-50': props.disabled },
        buttonVariants({ variant, size, className })
      )}
      {...props}
    />
  );

  return withArrow ? (
    <Bordered
      withArrow={withArrow}
      mobileCutHeight="12px"
      cutOffset={{
        from: 'bottom',
        offsetValue: '16px',
        mobileOffsetValue: '8px',
      }}
      className={widthFull ? 'w-full' : ''}>
      {CompWithProps}
    </Bordered>
  ) : (
    CompWithProps
  );
}
