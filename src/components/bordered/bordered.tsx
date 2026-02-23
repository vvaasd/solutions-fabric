// import styles from './bordered.module.css';
import { Icon } from '@/components';
import { useResize } from '@/hooks';
import { cn } from '@/lib';

type BorderedProps = React.HTMLAttributes<HTMLDivElement> & {
  cutSide?: 'left' | 'right';
  cutOffset?: {
    from: 'top' | 'bottom';
    offsetValue: string;
    mobileOffsetValue: string;
  };
  cutHeight?: string;
  mobileCutHeight?: string;
  withArrow?: boolean;
};

export const Bordered = ({
  cutSide = 'left',
  cutOffset = {
    from: 'bottom',
    offsetValue: '16px',
    mobileOffsetValue: '8px',
  },
  cutHeight = '28px',
  mobileCutHeight = '12px',
  withArrow,
  className,
  children,
  ...props
}: BorderedProps) => {
  const { screenType } = useResize();

  const isMobile = screenType === 'mobile';

  const cssVars = {
    '--segment-h': isMobile ? mobileCutHeight : cutHeight,
    '--offset-h': isMobile
      ? cutOffset.mobileOffsetValue
      : cutOffset.offsetValue,
  } as React.CSSProperties;

  return (
    <div
      style={{ ...cssVars }}
      className={cn(
        'border-primary before:bg-primary after:bg-primary relative w-fit border-y before:absolute before:top-0 before:w-px after:absolute after:bottom-0 after:w-px',
        {
          'after:border-l-px before:border-l-px border-r before:left-0 after:left-0':
            cutSide === 'left',
          'after:border-r-px before:border-r-px border-l before:right-0 after:right-0':
            cutSide === 'right',
          'before:h-[calc(100%-var(--offset-h)-var(--segment-h))] after:h-(--offset-h)':
            cutOffset.from === 'bottom',
          'before:h-(--offset-h) after:h-[calc(100%-var(--offset-h)-var(--segment-h))]':
            cutOffset.from === 'top',
        },
        className
      )}
      {...props}>
      {children}
      {withArrow && (
        <Icon
          name="arrow-top-right"
          className={cn('max-desktop:h-2 absolute', {
            'left-0': cutSide === 'left',
            'right-0 -scale-x-100': cutSide === 'right',
            'max-desktop:bottom-[calc(var(--offset-h)+(var(--segment-h)/2)-4px)] bottom-[calc(var(--offset-h)+(var(--segment-h)/2)-10px)]':
              cutOffset.from === 'bottom',
            'top-[calc(var(--offset-h)+(var(--segment-h)/2)-10px)]':
              cutOffset.from === 'top',
          })}
        />
      )}
    </div>
  );
};
