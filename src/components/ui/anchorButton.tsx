import { type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/index';
import { buttonVariants } from './buttonVariants';
import { Bordered } from '@/components';

export function AnchorButton({
  className,
  variant,
  size,
  withArrow,
  borderClassName,
  ...props
}: React.ComponentProps<'a'> &
  VariantProps<typeof buttonVariants> & {
    withArrow?: boolean;
    borderClassName?: string;
  }) {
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

  return withArrow ? (
    <Bordered
      // suppressHydrationWarning
      className={borderClassName}
      mobileCutHeight="12px"
      cutOffset={{
        from: 'bottom',
        offsetValue: '16px',
        mobileOffsetValue: '8px',
      }}
      withArrow={withArrow}>
      {comp}
    </Bordered>
  ) : (
    comp
  );
}
