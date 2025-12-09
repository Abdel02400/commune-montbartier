/* eslint-disable @typescript-eslint/no-unused-vars */
import type { Deduplicate, Fetcher } from '@models/deduplicate/deduplicate';

const cache = new Map();

const cloneData = <Data = unknown>(data: Data): Data => {
    try {
        return structuredClone(data);
    } catch (e) {
        return data;
    }
};

export const deduplicate = async <Data = unknown>(identifier: string, fetcher: Fetcher<Data>, time: number = 2000): ReturnType<Deduplicate<Data>> => {
    try {
        if (cache.get(identifier)) return { data: cloneData(await cache.get(identifier)), error: false };

        // eslint-disable-next-line no-async-promise-executor
        cache.set(identifier, new Promise(async (resolve, reject) => {
            try {
                resolve(await fetcher());
            } catch (e) {
                reject(e);
            }
        }));

        setTimeout(() => cache.delete(identifier), time);
        return { data: cloneData(await cache.get(identifier)), error: false };
    } catch (e) {
        if (cache.get(identifier)) cache.delete(identifier);
        return { data: undefined, error: e };
    }
};