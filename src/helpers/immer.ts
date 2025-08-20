/**
 * Checks if a given key is not a prototype-related property
 * @param value - The key to check
 * @returns true if the key is not constructor, prototype, or __proto__
 */
const isNotPrototypeKey = (value: string | symbol): boolean => {
  return (
    value !== 'constructor' && value !== 'prototype' && value !== '__proto__'
  );
};

/**
 * Creates a deep clone of an array
 * @param value - The array to clone
 * @returns A new array with all elements deep cloned
 */
const cloneArray = <T extends unknown>(value: T[]): T[] => {
  let i = 0;
  const il = value.length;
  const result = new Array(il);
  for (i; i < il; ++i) {
    result[i] = clone(value[i]);
  }
  return result;
};

/**
 * Creates a deep clone of an object, excluding prototype-related properties
 * @param target - The object to clone
 * @returns A new object with all properties deep cloned
 */
const cloneObject = <T extends Record<string | symbol, unknown>>(
  target: T
): T => {
  const result = {} as Record<string | symbol, unknown>;

  const targetKeys = Object.keys(target);
  let i: number, il: number, key: string | symbol;
  for (i = 0, il = targetKeys.length; i < il; ++i) {
    isNotPrototypeKey((key = targetKeys[i])) &&
      (result[key] = clone(target[key]));
  }
  return result as T;
};

/**
 * Concatenates two arrays by cloning all elements from both arrays
 * @param target - The first array
 * @param source - The second array to append
 * @returns A new array containing cloned elements from both arrays
 */
const concatArrays = <T>(target: T[], source: T[]): T[] => {
  const tl = target.length;
  const sl = source.length;
  let i = 0;
  const result = new Array<T>(tl + sl);
  for (i; i < tl; ++i) {
    result[i] = clone(target[i]);
  }
  for (i = 0; i < sl; ++i) {
    result[i + tl] = clone(source[i]);
  }
  return result;
};

/**
 * Determines if a value is a mergeable object (not null, not a RegExp, not a Date)
 * @param value - The value to check
 * @returns true if the value is a plain object that can be merged
 */
const isMergeableObject = (
  value: unknown
): value is Record<string | symbol, unknown> => {
  return (
    typeof value === 'object' &&
    value !== null &&
    !(value instanceof RegExp) &&
    !(value instanceof Date)
  );
};

/**
 * Checks if a value is a primitive type (not an object or null)
 * @param value - The value to check
 * @returns true if the value is primitive
 */
const isPrimitive = (value: unknown): boolean => {
  return typeof value !== 'object' || value === null;
};

/**
 * Checks if a value is primitive or a built-in object (RegExp, Date, Buffer)
 * Function implementation varies based on Buffer availability in the environment
 */
const isPrimitiveOrBuiltIn: (value: unknown) => boolean =
  typeof Buffer !== 'undefined'
    ? (value: unknown) =>
        typeof value !== 'object' ||
        value === null ||
        value instanceof RegExp ||
        value instanceof Date ||
        value instanceof Buffer
    : (value: unknown) =>
        typeof value !== 'object' ||
        value === null ||
        value instanceof RegExp ||
        value instanceof Date;

/**
 * Strategy for merging arrays - currently uses concatenation
 */
const mergeArray = concatArrays;

/**
 * Creates a deep clone of any value
 * - For mergeable objects: recursively clones arrays and objects
 * - For primitives and built-in objects: returns the value as-is
 * @param entry - The value to clone
 * @returns A deep clone of the input value
 */
export const clone = <T>(entry: T): T => {
  return isMergeableObject(entry)
    ? Array.isArray(entry)
      ? (cloneArray(entry as unknown[]) as T)
      : (cloneObject(entry) as T)
    : entry;
};

/**
 * Merges two objects by combining their properties
 * - Properties only in target are cloned to result
 * - Properties only in source are cloned to result
 * - Properties in both are recursively deep merged
 * @param target - The target object
 * @param source - The source object to merge into target
 * @returns A new object with merged properties
 */
const mergeObject = <T extends Record<string | symbol, unknown>>(
  target: T,
  source: T
): T => {
  const result = {} as Record<string | symbol, unknown>;
  const targetKeys = Object.keys(target);
  const sourceKeys = Object.keys(source);
  let i: number, il: number, key: string | symbol;
  for (i = 0, il = targetKeys.length; i < il; ++i) {
    isNotPrototypeKey((key = targetKeys[i])) &&
      sourceKeys.indexOf(key) === -1 &&
      (result[key] = clone(target[key]));
  }

  for (i = 0, il = sourceKeys.length; i < il; ++i) {
    if (!isNotPrototypeKey((key = sourceKeys[i]))) {
      continue;
    }

    if (key in target) {
      if (targetKeys.indexOf(key) !== -1) {
        result[key] = deepMerge(target[key] as T, source[key] as T);
      }
    } else {
      result[key] = clone(source[key]);
    }
  }
  return result as T;
};

/**
 * Performs a deep merge of two values with the following rules:
 * - If source is primitive, return source
 * - If target is primitive/built-in, clone and return source
 * - If both are arrays, merge them using the array merge strategy
 * - If types don't match (array vs object), clone and return source
 * - If both are objects, merge them recursively
 * @param target - The target value to merge into
 * @param source - The source value to merge from
 * @returns The merged result
 */
export const deepMerge = <T>(target: T, source: Partial<T>): T => {
  const sourceIsArray = Array.isArray(source);
  const targetIsArray = Array.isArray(target);

  if (isPrimitive(source)) {
    return source as T;
  } else if (isPrimitiveOrBuiltIn(target)) {
    return clone(source) as T;
  } else if (sourceIsArray && targetIsArray) {
    return mergeArray(target as unknown[], source as unknown[]) as T;
  } else if (sourceIsArray !== targetIsArray) {
    return clone(source) as T;
  } else {
    return mergeObject(
      target as Record<string | symbol, unknown>,
      source as Record<string | symbol, unknown>
    ) as T;
  }
};
