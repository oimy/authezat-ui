import { AuthezatApiRequestBuilder } from '../base/api-request.instance.ts';
import type { Endpoint, EndpointDetail, EndpointDetailSave, EndpointSave } from './endpoint.model.ts';

export const getEndpointsByServerSrl = AuthezatApiRequestBuilder()
    .setPath<{ serverSrl: number }>(({ serverSrl }) => `/server/servers/${serverSrl}/endpoints`)
    .setResponse<Endpoint[]>()
    .setAudit()
    .build();

export const postEndpointsByServerSrl = AuthezatApiRequestBuilder()
    .setMethod('POST')
    .setPath<{ serverSrl: number }>(({ serverSrl }) => `/server/servers/${serverSrl}/endpoints/bulk`)
    .setBody<EndpointSave[]>()
    .setAudit()
    .build();

export const postEndpointRole = AuthezatApiRequestBuilder()
    .setMethod('POST')
    .setPath<{ endpointSrl: number; roleSrl: number }>(
        ({ endpointSrl, roleSrl }) => `/server/endpoints/${endpointSrl}/roles/${roleSrl}`,
    )
    .setAudit()
    .build();

export const deleteEndpointRole = AuthezatApiRequestBuilder()
    .setMethod('DELETE')
    .setPath<{ endpointSrl: number; roleSrl: number }>(
        ({ endpointSrl, roleSrl }) => `/server/endpoints/${endpointSrl}/roles/${roleSrl}`,
    )
    .setAudit()
    .build();

export const getEndpointDetail = AuthezatApiRequestBuilder()
    .setPath<{ endpointSrl: number }>(({ endpointSrl }) => `/server/endpoints/${endpointSrl}/detail`)
    .setResponse<EndpointDetail | null>()
    .build();

export const putEndpointDetail = AuthezatApiRequestBuilder()
    .setMethod('PUT')
    .setPath<{ endpointSrl: number }>(({ endpointSrl }) => `/server/endpoints/${endpointSrl}/detail`)
    .setBody<EndpointDetailSave>()
    .setResponse<EndpointDetail>()
    .setAudit()
    .build();
