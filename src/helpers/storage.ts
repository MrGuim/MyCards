import { MMKV } from "react-native-mmkv";

/**
 * Generic storage class. DO NOT use this directly. Instead, use the exported
 * storage instances below.
 */
export class Storage<Schema extends unknown> {
  protected store: MMKV;

  constructor({ id }: { id: string }) {
    this.store = new MMKV({ id });
  }

  private replacer(key: string, value: any): any {
    return value instanceof Date ? value.toISOString() : value;
  }

  private reviver(key: string, value: any): any {
    return typeof value === "string" &&
      value.match(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/)
      ? new Date(value)
      : value;
  }

  /**
   * Store a value in storage based on scopes and/or keys
   */
  set<Key extends Extract<keyof Schema, string>>(
    key: Key,
    value: Schema[Key]
  ): void;
  set(key: string, value: any): void;
  set(key: string, value: any): void {
    // stored as `{ data: <value> }` structure to ease stringification
    this.store.set(key, JSON.stringify(value, this.replacer));
  }

  /**
   * Get a value from storage based on scopes and/or keys
   */
  get<Key extends Extract<keyof Schema, string>>(
    key: Key
  ): Schema[Key] | undefined;
  get(key: string): any | undefined;
  get(key: string): any | undefined {
    const res = this.store.getString(key);
    if (!res) return undefined;

    return JSON.parse(res, this.reviver);
  }

  /**
   * Check if a value is in the storage based on scopes and/or keys
   */
  has<Key extends Extract<keyof Schema, string>>(key: Key): boolean;
  has(key: string): boolean;
  has(key: string): boolean {
    return this.store.contains(key);
  }

  /**
   * Remove a value from storage based on scopes and/or keys
   */
  remove<Key extends Extract<keyof Schema, string> | string>(key: Key): void;
  remove(key: string): void;
  remove(key: string): void {
    this.store.delete(key);
  }

  /**
   * Remove all values from storage
   */
  clear() {
    this.store.clearAll();
  }
}

/**
 * Global storage that you can use accros the app
 */
export const storage = new Storage({ id: "global" });
