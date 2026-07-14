import { useState } from 'react';
import { userFormConfigs } from '../form/configs/user-form-configs';
import { DynamicForm } from '../form/dynamic-form';
import type { FormValues } from '../form/types';

export const UserFormPage = () => {
  const [selectedUserId, setSelectedUserId] = useState(userFormConfigs[0].userId);
  const [submittedValues, setSubmittedValues] = useState<FormValues | null>(null);

  const selectedConfig = userFormConfigs.find((config) => config.userId === selectedUserId);

  if (!selectedConfig) {
    return null;
  }

  const handleSubmit = (values: FormValues) => {
    setSubmittedValues(values);
  };

  return (
    <div style={{ width: '600px', margin: '0 auto' }}>
      <h1>ユーザー別入力フォーム</h1>
      <p>ユーザーを切り替えると、表示される入力項目が変わります。</p>

      <label htmlFor="user-select">ユーザー選択</label>
      <select
        id="user-select"
        value={selectedUserId}
        onChange={(event) => {
          setSelectedUserId(event.target.value);
          setSubmittedValues(null);
        }}
        style={{ display: 'block', marginBottom: '24px' }}
      >
        {userFormConfigs.map((config) => (
          <option key={config.userId} value={config.userId}>
            {config.displayName}
          </option>
        ))}
      </select>

      <DynamicForm key={selectedUserId} config={selectedConfig} onSubmit={handleSubmit} />

      {submittedValues ? (
        <pre style={{ marginTop: '24px', background: '#f5f5f5', padding: '12px' }}>
          {JSON.stringify(
            Object.fromEntries(
              Object.entries(submittedValues).map(([key, value]) => [
                key,
                value instanceof File ? value.name : value,
              ]),
            ),
            null,
            2,
          )}
        </pre>
      ) : null}
    </div>
  );
};
