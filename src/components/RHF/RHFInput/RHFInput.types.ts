import type { Path } from 'react-hook-form';

export type RHFInputProps<T> = React.ComponentProps<'input'> & {
  name: Path<T>;
};
