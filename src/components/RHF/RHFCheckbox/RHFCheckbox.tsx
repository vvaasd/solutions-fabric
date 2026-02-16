import type { FieldValues } from 'react-hook-form';
import type { RHFCheckboxProps } from './RHFCheckbox.types';
import { Checkbox } from '@/components/ui';
import { Controller, useFormContext } from 'react-hook-form';

export const RHFCheckbox = <T extends FieldValues>({
  name,
  children,
  ...props
}: RHFCheckboxProps<T>) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { value, onChange } }) => (
        <Checkbox
          checked={Boolean(value)}
          onCheckedChange={onChange}
          {...props}>
          {children}
        </Checkbox>
      )}
    />
  );
};
