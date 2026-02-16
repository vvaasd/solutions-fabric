import type { CheckboxProps } from '@/components/ui';
import type { Path } from 'react-hook-form';

export type RHFCheckboxProps<T> = CheckboxProps & {
  name: Path<T>;
};
