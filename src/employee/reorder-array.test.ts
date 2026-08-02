import { describe, expect, it } from 'vitest';
import { reorderArray } from './reorder-array';

describe('reorderArray', () => {
  it('同じインデックスの場合は配列を変更しない', () => {
    const items = ['a', 'b', 'c'];
    expect(reorderArray(items, 1, 1)).toEqual(['a', 'b', 'c']);
  });

  it('要素を後方へ移動する', () => {
    const items = ['a', 'b', 'c', 'd'];
    expect(reorderArray(items, 0, 2)).toEqual(['b', 'c', 'a', 'd']);
  });

  it('要素を前方へ移動する', () => {
    const items = ['a', 'b', 'c', 'd'];
    expect(reorderArray(items, 3, 1)).toEqual(['a', 'd', 'b', 'c']);
  });

  it('元の配列を変更しない', () => {
    const items = ['a', 'b', 'c'];
    reorderArray(items, 0, 2);
    expect(items).toEqual(['a', 'b', 'c']);
  });
});
