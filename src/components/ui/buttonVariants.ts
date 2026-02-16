import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  `inline-flex items-center justify-center gap-2 whitespace-nowrap
  transition-all bg-transparent font-light
  disabled:pointer-events-none disabled:opacity-50
  [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0
  outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]
  aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive`,
  {
    variants: {
      variant: {
        default: `text-xl border border-primary text-foreground shadow-button hover:text-primary`,
        link: 'text-foreground text-xs no-underline hover:text-primary',
        icon: 'text-foreground hover:text-primary',
        ghost: 'bg-transparent',
        glass:
          'bg-black/5 backdrop-blur-md text-background-constant hover:text-primary',
        destructive:
          'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
        outline:
          'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
      },
      size: {
        default: 'px-8 py-4',
        sm: 'px-8 py-2.5 text-xs',
        lg: 'px-9 py-6 text-2xl',
        none: '',
        icon: 'size-8',
        'icon-lg': 'size-21',
        'icon-unset': '',
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);
