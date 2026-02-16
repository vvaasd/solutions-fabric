import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  `inline-flex items-center justify-center gap-2 whitespace-nowrap
  rounded-full text-sm transition-all
  disabled:pointer-events-none disabled:opacity-50
  [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0
  outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]
  aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive`,
  {
    variants: {
      variant: {
        default: `bg-foreground text-sm text-background shadow-button hover:bg-primary hover:text-foreground dark:hover:text-background leading-sm`,
        link: 'text-accent no-underline text-sm hover:text-primary active:text-primary',
        icon: 'text-foreground hover:text-primary',
        glass:
          'bg-black/5 backdrop-blur-md text-background-constant hover:text-primary',
        destructive:
          'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
        outline:
          'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'bg-transparent p-0',
      },
      size: {
        default: 'px-8 py-[10px]',
        lg: 'px-9 py-6 text-2xl',
        none: '',
        icon: 'size-8',
        'icon-lg': 'size-21',
        'icon-unset': '',
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);
