import { Textarea } from '@/components/ui';
import { Controller, useFormContext, type FieldValues } from 'react-hook-form';
import type { RHFTextareaProps } from './RHFTextarea.types';

export const RHFTextarea = <T extends FieldValues>({
  name,
  ...props
}: RHFTextareaProps<T>) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => <Textarea {...field} {...props} />}
    />
  );
};
