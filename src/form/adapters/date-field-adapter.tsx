import type { FormFieldAdapter } from './types';

export const dateFieldAdapter: FormFieldAdapter = {
  type: 'date',
  render({ field, value, onChange }) {
    return (
      <div key={field.id}>
        <label htmlFor={field.id}>{field.label}</label>
        <input
          id={field.id}
          type="date"
          name={field.name}
          value={typeof value === 'string' ? value : ''}
          required={field.required}
          onChange={(event) => onChange(field.name, event.target.value)}
        />
      </div>
    );
  },
};
