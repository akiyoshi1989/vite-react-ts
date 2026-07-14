import type { FormFieldAdapter } from './types';

export const imageFieldAdapter: FormFieldAdapter = {
  type: 'image',
  render({ field, value, onChange }) {
    const fileName = value instanceof File ? value.name : '';

    return (
      <div key={field.id}>
        <label htmlFor={field.id}>{field.label}</label>
        <input
          id={field.id}
          type="file"
          name={field.name}
          accept="image/*"
          required={field.required}
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            onChange(field.name, file);
          }}
        />
        {fileName ? <p data-testid={`${field.name}-filename`}>{fileName}</p> : null}
      </div>
    );
  },
};
