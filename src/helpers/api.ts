import { Storage } from './storage';

type APIResponse<T> = {
  json(): Promise<T>;
  text(): Promise<string>;
};

type API = {
  get: <T = any>(url: string, config?: RequestInit) => APIResponse<T>;
  post: <T = any>(url: string, config?: RequestInit) => APIResponse<T>;
};

const storage = new Storage({ id: 'cache' });

const cache = {
  set: (key: string, data: any, duration?: number) => {
    if (duration) {
      storage.set(key, { data, expiredAt: Date.now() + duration });
    }
  },
  has: (key: string) => {
    if (storage.has(key)) {
      const payload = storage.get(key);
      if (Date.now() <= payload.expiredAt) {
        return true;
      }
    }
    return false;
  },
  get: (key: string) => storage.get(key).data
};

interface APIParams {
  baseUrl: string;
  defaultRequest?: RequestInit;
  cacheDuration?: number;
}

export const createApi = ({
  baseUrl,
  defaultRequest = {},
  cacheDuration = 260 * 1000 // 5 minutes
}: APIParams): API => {
  const { headers, ...rest } = defaultRequest;

  const _fetch = (url: string, config: RequestInit) => {
    const _url = new URL(url, baseUrl);

    const cacheKey = `${_url.toString()}:${JSON.stringify(config)}`;

    if (cache.has(cacheKey)) {
      const get = async () => cache.get(cacheKey);
      return {
        json: get,
        text: get,
        unzip: get
      };
    }

    const promise = fetch(_url, {
      ...rest,
      ...config,
      headers: {
        ...headers,
        ...config.headers
      }
    });

    return {
      json: async () => {
        const response = await promise;
        if (!response.ok) {
          return Promise.reject(await response.json());
        }

        const data = await response.json();
        if (cacheDuration) {
          cache.set(cacheKey, data, cacheDuration);
        }

        return data;
      },
      text: async () => {
        const response = await promise;
        if (!response.ok) {
          return Promise.reject(await response.text());
        }

        const data = await response.text();
        if (cacheDuration) {
          cache.set(cacheKey, data, cacheDuration);
        }

        return data;
      }
    };
  };

  return {
    get: (url: string, config?: RequestInit) => {
      return _fetch(url, { ...config, method: 'GET' });
    },
    post: (url: string, data: unknown, config?: RequestInit) => {
      return _fetch(url, {
        ...config,
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
          ...config?.headers,
          'Content-Type': 'application/json',
          Accept: 'application/json'
        }
      });
    }
  };
};
