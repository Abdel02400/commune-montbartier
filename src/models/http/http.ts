/* eslint-disable @typescript-eslint/no-explicit-any */
type DataType<T> = T;

export type Response<T = { [key: string]: any }> = {
    data?: DataType<T>;
    status: ResponseStatus;
    message?: string;
};

export enum ResponseStatus {
    Ok = 'ok',
    Ko = 'ko'
}

// http resquest data type
export type DataNewsType = {
    imgSrc: string;
    title: string;
    link: string;
    content: string;
    createdAt: string;
}