import type { Path } from 'react-hook-form';

export type RHFTextareaProps<T> = React.ComponentProps<'textarea'> & {
  name: Path<T>;
};
