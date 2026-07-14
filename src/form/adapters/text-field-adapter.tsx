import type { FormFieldAdapter } from './types';

export const textFieldAdapter: FormFieldAdapter = {
  type: 'text',
  render({ field, value, onChange }) {
    return (
      <div key={field.id}>
        <label htmlFor={field.id}>{field.label}</label>
        <input
          id={field.id}
          type="text"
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
