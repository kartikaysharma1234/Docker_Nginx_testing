import type { FieldError, FieldErrors } from 'react-hook-form';

export const getFieldError = <T extends Record<string, unknown>>(
  errors: FieldErrors<T>,
  fieldName: keyof T
): string | undefined => {
  const fieldError = errors[fieldName] as FieldError | undefined;
  return fieldError?.message;
};

