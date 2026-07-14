import type { ReactNode } from 'react';
import type { FieldType, FormFieldConfig, FormFieldValue } from '../types';

export type FormFieldAdapterProps = {
  field: FormFieldConfig;
  value: FormFieldValue;
  onChange: (name: string, value: FormFieldValue) => void;
};

export interface FormFieldAdapter {
  readonly type: FieldType;
  render(props: FormFieldAdapterProps): ReactNode;
}
