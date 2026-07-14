import type { UserFormConfig } from '../types';

export const userFormConfigs: UserFormConfig[] = [
  {
    userId: 'user-a',
    displayName: 'ユーザーA（基本情報）',
    fields: [
      {
        id: 'user-a-name',
        type: 'text',
        name: 'name',
        label: '氏名',
        placeholder: '山田 太郎',
        required: true,
      },
      {
        id: 'user-a-bio',
        type: 'textarea',
        name: 'bio',
        label: '自己紹介',
        placeholder: '自己紹介を入力してください',
      },
    ],
  },
  {
    userId: 'user-b',
    displayName: 'ユーザーB（日付・画像）',
    fields: [
      {
        id: 'user-b-birth-date',
        type: 'date',
        name: 'birthDate',
        label: '生年月日',
        required: true,
      },
      {
        id: 'user-b-avatar',
        type: 'image',
        name: 'avatar',
        label: 'プロフィール画像',
        required: true,
      },
    ],
  },
  {
    userId: 'user-c',
    displayName: 'ユーザーC（全項目）',
    fields: [
      {
        id: 'user-c-title',
        type: 'text',
        name: 'title',
        label: 'タイトル',
        placeholder: 'タイトルを入力',
        required: true,
      },
      {
        id: 'user-c-description',
        type: 'textarea',
        name: 'description',
        label: '説明',
        placeholder: '説明を入力',
      },
      {
        id: 'user-c-event-date',
        type: 'date',
        name: 'eventDate',
        label: 'イベント日',
        required: true,
      },
      {
        id: 'user-c-thumbnail',
        type: 'image',
        name: 'thumbnail',
        label: 'サムネイル画像',
      },
    ],
  },
];

export const getUserFormConfig = (userId: string): UserFormConfig | undefined => {
  return userFormConfigs.find((config) => config.userId === userId);
};
