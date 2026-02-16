import { cn } from '@/lib';

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  pauseOnHover?: boolean;
}

export const Marquee = ({
  children,
  pauseOnHover = false,
  className,
  ...props
}: MarqueeProps) => {
  return (
    <div
      className={cn('group flex w-full overflow-hidden', className)}
      {...props}>
      <div
        className={cn(
          'animate-marquee flex shrink-0 items-center justify-around',
          pauseOnHover && 'group-hover:paused'
        )}>
        {children}
      </div>

      {Array.from({ length: 2 }).map((_, index) => (
        <div
          key={index}
          className={cn(
            'animate-marquee flex shrink-0 items-center justify-around',
            pauseOnHover && 'group-hover:paused'
          )}
          aria-hidden={index === 0 ? 'false' : 'true'}>
          {children}
        </div>
      ))}
    </div>
  );
};
