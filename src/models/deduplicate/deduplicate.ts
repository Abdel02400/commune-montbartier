export type DeduplicateReturn<Data> = Promise<{
    data: Data | undefined,
    error: boolean | unknown
}>

export type Fetcher<Data = unknown> = () => Promise<Data>

export type Deduplicate<Data> = (identifier: string, fetcher: Fetcher, time: number) => DeduplicateReturn<Data>