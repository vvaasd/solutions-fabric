import { cn } from '@/lib';
import type { FieldError } from 'react-hook-form';

export const RHFError = ({
  error,
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  error: FieldError | undefined;
}) => {
  if (!error) return null;

  return (
    <span className={cn('text-destructive text-xs', className)} {...props}>
      {error.message}
    </span>
  );
};
