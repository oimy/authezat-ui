import { AuthezatApiRequestBuilder } from '../base/api-request.instance.ts';
import type { Endpoint, EndpointDetail, EndpointSave } from './endpoint.model.ts';

export const getEndpointsByServerSrl = AuthezatApiRequestBuilder()
    .setPath<{ serverSrl: number }>(({ serverSrl }) => `/server/servers/${serverSrl}/endpoints`)
    .setResponse<Endpoint[]>()
    .setAudit('access')
    .build();

export const postEndpointsByServerSrl = AuthezatApiRequestBuilder()
    .setMethod('POST')
    .setPath<{ serverSrl: number }>(({ serverSrl }) => `/server/servers/${serverSrl}/endpoints/bulk`)
    .setBody<EndpointSave[]>()
    .setAudit('create')
    .build();

export const postEndpointRole = AuthezatApiRequestBuilder()
    .setMethod('POST')
    .setPath<{ endpointSrl: number; roleSrl: number }>(
        ({ endpointSrl, roleSrl }) => `/server/endpoints/${endpointSrl}/roles/${roleSrl}`,
    )
    .setAudit('create')
    .build();

export const deleteEndpointRole = AuthezatApiRequestBuilder()
    .setMethod('DELETE')
    .setPath<{ endpointSrl: number; roleSrl: number }>(
        ({ endpointSrl, roleSrl }) => `/server/endpoints/${endpointSrl}/roles/${roleSrl}`,
    )
    .setAudit('delete')
    .build();

export const getEndpointDetail = AuthezatApiRequestBuilder()
    .setPath<{ endpointSrl: number }>(({ endpointSrl }) => `/server/endpoints/${endpointSrl}/details`)
    .setResponse<EndpointDetail>()
    .build();
