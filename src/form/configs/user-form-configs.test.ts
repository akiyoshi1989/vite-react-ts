import { describe, expect, it } from 'vitest';
import { getUserFormConfig, userFormConfigs } from './user-form-configs';

describe('userFormConfigs', () => {
  it('ユーザーごとに異なる項目設定を持つ', () => {
    const userA = getUserFormConfig('user-a');
    const userB = getUserFormConfig('user-b');
    const userC = getUserFormConfig('user-c');

    expect(userA?.fields.map((field) => field.type)).toEqual(['text', 'textarea']);
    expect(userB?.fields.map((field) => field.type)).toEqual(['date', 'image']);
    expect(userC?.fields.map((field) => field.type)).toEqual([
      'text',
      'textarea',
      'date',
      'image',
    ]);
  });

  it('存在しないユーザーIDでは undefined を返す', () => {
    expect(getUserFormConfig('unknown-user')).toBeUndefined();
  });

  it('全ユーザー設定に必須プロパティが含まれる', () => {
    for (const config of userFormConfigs) {
      expect(config.userId).toBeTruthy();
      expect(config.displayName).toBeTruthy();
      expect(config.fields.length).toBeGreaterThan(0);
    }
  });
});
