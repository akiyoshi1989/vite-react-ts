import type { FieldType } from '../types';
import { dateFieldAdapter } from './date-field-adapter';
import { imageFieldAdapter } from './image-field-adapter';
import { textFieldAdapter } from './text-field-adapter';
import { textareaFieldAdapter } from './textarea-field-adapter';
import type { FormFieldAdapter } from './types';

const adapters: FormFieldAdapter[] = [
  textFieldAdapter,
  textareaFieldAdapter,
  dateFieldAdapter,
  imageFieldAdapter,
];

const adapterMap = new Map<FieldType, FormFieldAdapter>(
  adapters.map((adapter) => [adapter.type, adapter]),
);

export const getFieldAdapter = (type: FieldType): FormFieldAdapter => {
  const adapter = adapterMap.get(type);
  if (!adapter) {
    throw new Error(`Unsupported field type: ${type}`);
  }
  return adapter;
};

export const fieldAdapterRegistry = {
  get: getFieldAdapter,
  getAll: () => [...adapters],
};
