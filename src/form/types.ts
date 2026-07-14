export type FieldType = 'text' | 'textarea' | 'date' | 'image';

export type FormFieldConfig = {
  id: string;
  type: FieldType;
  name: string;
  label: string;
  required?: boolean;
  placeholder?: string;
};

export type UserFormConfig = {
  userId: string;
  displayName: string;
  fields: FormFieldConfig[];
};

export type FormFieldValue = string | File | null;

export type FormValues = Record<string, FormFieldValue>;
