import { HttpResponse } from 'msw';

export const createSimpleResponse = (status: number) => {
    return HttpResponse.json(null, { status });
};
