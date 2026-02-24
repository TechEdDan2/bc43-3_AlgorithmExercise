import { describe, it, expect } from 'vitest';
const { radixSort } = require("./radix");

describe('radixSort', function () {
  it('should exist', function () {
    expect(typeof radixSort).toBe('function', "did you remember to define the 'radixSort' function?");
  });

  it('should sort numbers in ascending order', function () {
    expect(radixSort([4, 20, 12, 10, 7, 9])).toEqual(
      [4, 7, 9, 10, 12, 20],
      "radixSort([4, 20, 12, 10, 7, 9]) should equal [4, 7, 8, 10, 12, 20]"
    );
  });
});

