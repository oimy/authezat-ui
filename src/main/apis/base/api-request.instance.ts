import { createApiRequestBuilder } from './api-request.builder.ts';

export const AuthezatApiRequestBuilder = () => createApiRequestBuilder({ baseUrl: '/api/authezat/v1' });

export const EdgeApiRequestBuilder = () => createApiRequestBuilder({ baseUrl: '/edge' });
