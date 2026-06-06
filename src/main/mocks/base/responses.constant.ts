import { DefaultBodyType, HttpResponse } from 'msw';

export const HttpResponses: Record<number, HttpResponse<DefaultBodyType>> = {
    // 200
    200: HttpResponse.json(null, { status: 200 }),
    201: HttpResponse.json(null, { status: 201 }),
    // 400
    400: HttpResponse.json(null, { status: 400 }),
    404: HttpResponse.json(null, { status: 404 }),
    422: HttpResponse.json(null, { status: 422 }),
};
