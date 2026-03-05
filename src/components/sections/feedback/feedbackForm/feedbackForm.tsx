// import styles from './feedbackForm.module.css';
import { feedbackFormSchema } from './feedbackForm.module.validation';
import type { FeedbackFormData } from './feedbackForm.module.types';
import { cn, toast } from '@/lib';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Label, Button, AnchorButton } from '@/components/ui';
import { RHFCheckbox, RHFError, RHFInput, RHFTextarea } from '@/components/RHF';
import { Loader2 } from 'lucide-react';

type FeedbackFormProps = React.HTMLAttributes<HTMLFormElement>;

export const FeedbackForm = ({ className, ...props }: FeedbackFormProps) => {
  const methods = useForm<FeedbackFormData>({
    resolver: zodResolver(feedbackFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
      service: '',
      repoLink: '',
    },
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: true,
    shouldFocusError: true,
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = methods;

  const onSubmit = async (data: FeedbackFormData) => {
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain',
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Response not ok');
      }

      toast('Заявка успешно отправлена!', 'success');
      reset();
      if (typeof ym === 'function') {
        ym(107142143, 'reachGoal', 'success_form_submission');
      }
    } catch {
      toast('Ошибка сервера, попробуйте позже.', 'error');
    }
  };

  const onValidationError = () => {
    toast(
      'Введите ваше имя, подтвердите согласие и\u00A0укажите\u00A0хотя\u00A0бы\u00A0один\u00A0способ\u00A0связи.',
      'error'
    );
  };

  return (
    <FormProvider {...methods}>
      <form
        className={cn('max-w-[288px]', className)}
        onSubmit={handleSubmit(onSubmit, onValidationError)}
        {...props}>
        <div className="max-desktop:gap-5 flex flex-col gap-6">
          <RHFInput<FeedbackFormData> name="name" placeholder="Имя *" />
          <RHFInput<FeedbackFormData> name="phone" placeholder="Телефон  *" />
          <RHFInput<FeedbackFormData>
            name="repoLink"
            placeholder="Ссылка на репозиторий"
          />
          <RHFInput<FeedbackFormData> name="email" placeholder="Email" />
          <RHFInput<FeedbackFormData>
            name="service"
            placeholder="Выберите услугу"
          />
          <RHFTextarea<FeedbackFormData>
            name="message"
            placeholder="Сообщение"
            className="min-h-36"
          />
          <Button
            widthFull
            className="w-full"
            withArrow
            type="submit"
            disabled={isSubmitting}>
            {!isSubmitting ? (
              'ОСТАВИТЬ ЗАЯВКУ'
            ) : (
              <Loader2 className="size-4 animate-spin" />
            )}
          </Button>
        </div>
        <Label className="leading-sm mt-3 text-xs font-light tracking-tight">
          <RHFCheckbox<FeedbackFormData> name="policy" />
          <div>
            Я подтверждаю, что я ознакомился
            <br />
            с&nbsp;
            <AnchorButton
              variant="link"
              href="/policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs underline"
              size={'none'}>
              политикой конфиденциальности
            </AnchorButton>{' '}
            и&nbsp;даю согласие на&nbsp;обработку персональных данных
          </div>
        </Label>
        <RHFError error={errors.policy} />
      </form>
    </FormProvider>
  );
};
