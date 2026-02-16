import * as React from 'react';

import { cn } from '@/lib/index';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'focus:border-primary not-placeholder-shown:border-primary hover:border-primary file:text-foreground placeholder:text-primary selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-primary w-full min-w-0 border bg-transparent px-5 py-4 text-xs font-light transition-[color,border-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
        'focus:border-primary',
        'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
        className
      )}
      {...props}
    />
  );
}

export { Input };
