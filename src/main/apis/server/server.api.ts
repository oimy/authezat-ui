import { AuthezatApiRequestBuilder } from '../base/api-request.instance.ts';
import type { Server, ServerSave } from './server.model.ts';

export const getServers = AuthezatApiRequestBuilder()
    .setPath(() => `/server/servers`)
    .setResponse<Server[]>()
    .setAudit()
    .build();

export const getServer = AuthezatApiRequestBuilder()
    .setPath<{ serverSrl: number }>(({ serverSrl }) => `/server/servers/${serverSrl}`)
    .setResponse<Server>()
    .build();

export const postServer = AuthezatApiRequestBuilder()
    .setMethod('POST')
    .setPath(() => `/server/servers`)
    .setBody<ServerSave>()
    .setAudit()
    .build();
