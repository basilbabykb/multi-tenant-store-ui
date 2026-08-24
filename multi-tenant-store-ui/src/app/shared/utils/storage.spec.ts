import { readJsonArray } from './storage';

describe('readJsonArray', () => {
  const key = 'test::storage-key';

  afterEach(() => {
    localStorage.removeItem(key);
  });

  it('returns an empty array when nothing is stored', () => {
    expect(readJsonArray(key)).toEqual([]);
  });

  it('parses a stored JSON array', () => {
    localStorage.setItem(key, JSON.stringify([1, 2, 3]));
    expect(readJsonArray<number>(key)).toEqual([1, 2, 3]);
  });

  it('returns [] and clears the key when the stored value is malformed JSON', () => {
    localStorage.setItem(key, '{ not valid json');
    expect(readJsonArray(key)).toEqual([]);
    expect(localStorage.getItem(key)).toBeNull();
  });

  it('returns [] and clears the key when the stored value is valid JSON but not an array', () => {
    localStorage.setItem(key, JSON.stringify({ foo: 'bar' }));
    expect(readJsonArray(key)).toEqual([]);
    expect(localStorage.getItem(key)).toBeNull();
  });
});
