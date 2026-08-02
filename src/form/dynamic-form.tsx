import { type SubmitEvent, useState } from 'react';
import { getFieldAdapter } from './adapters/field-adapter-registry';
import type { FormFieldValue, FormValues, UserFormConfig } from './types';

type DynamicFormProps = {
  config: UserFormConfig;
  onSubmit: (values: FormValues) => void;
};

const createInitialValues = (config: UserFormConfig): FormValues => {
  return Object.fromEntries(config.fields.map((field) => [field.name, null]));
};

export const DynamicForm = ({ config, onSubmit }: DynamicFormProps) => {
  const [values, setValues] = useState<FormValues>(() => createInitialValues(config));

  const handleChange = (name: string, value: FormFieldValue) => {
    setValues((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {config.fields.map((field) => {
        const adapter = getFieldAdapter(field.type);
        return adapter.render({
          field,
          value: values[field.name] ?? null,
          onChange: handleChange,
        });
      })}
      <button type="submit">送信</button>
    </form>
  );
};
