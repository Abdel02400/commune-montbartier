import { deduplicate } from '@utils/deduplicate/deduplicate';
import { ResponseStatus, type DataNewsType, type Response } from '@models/http/http';
import { BASE_ROUTE_API, ENABLE_MOCK } from '@config/generic';
import { getNewsMock } from '@mocks/getNews.mock';

type UseLoadNewsReturn = {
    fetchData: () => Promise<Response<DataNewsType[]>>;
};

export function useLoadNews(): UseLoadNewsReturn {
    const requestApi = async (): Promise<Response<DataNewsType[]>> => {
        if (ENABLE_MOCK) return getNewsMock();

        const r = await fetch(`${BASE_ROUTE_API}news`);
        const res = await r.json();

        return { status: ResponseStatus.Ok, data: res};
    };

    const fetchData = async (): Promise<Response<DataNewsType[]>> => {
        const { data: tmpRes } = await deduplicate<Response<DataNewsType[]>>('load-news', requestApi);

        if (tmpRes === undefined || tmpRes.status !== ResponseStatus.Ok) return { status: ResponseStatus.Ko };
        return { status: ResponseStatus.Ok, data: tmpRes.data };
    };

    return {
        fetchData
    };
}