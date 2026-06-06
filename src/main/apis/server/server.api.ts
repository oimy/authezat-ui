import { AuthezatApiRequestBuilder } from '../base/api-request.instance.ts';
import type { Server } from './server.models.ts';

export const getServers = AuthezatApiRequestBuilder()
    .setPath(() => `/server/servers`)
    .setResponse<Server[]>()
    .build();

export const getServer = AuthezatApiRequestBuilder()
    .setPath<{ serverSrl: number }>(({ serverSrl }) => `/server/servers/${serverSrl}`)
    .setResponse<Server>()
    .build();
