import { AuthezatApiRequestBuilder } from '@apis/base/api-request.instance';
import type { ApplicationCreate, ApplicationList } from './application.model';

export const postApplication = AuthezatApiRequestBuilder()
    .setMethod('POST')
    .setPath<{ name: string }>(({ name }) => `/vault/application/${name}`)
    .setBody<ApplicationCreate>()
    .build();

export const getApplicationList = AuthezatApiRequestBuilder()
    .setMethod('GET')
    .setPath(() => '/vault/application/list')
    .setResponse<ApplicationList>()
    .build();

export const deleteApplication = AuthezatApiRequestBuilder()
    .setMethod('DELETE')
    .setPath<{ name: string }>(({ name }) => `/vault/application/${name}`)
    .build();
