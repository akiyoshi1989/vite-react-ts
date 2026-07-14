import type { FormFieldAdapter } from './types';

export const textareaFieldAdapter: FormFieldAdapter = {
  type: 'textarea',
  render({ field, value, onChange }) {
    return (
      <div key={field.id}>
        <label htmlFor={field.id}>{field.label}</label>
        <textarea
          id={field.id}
          name={field.name}
          value={typeof value === 'string' ? value : ''}
          placeholder={field.placeholder}
          required={field.required}
          onChange={(event) => onChange(field.name, event.target.value)}
        />
      </div>
    );
  },
};
