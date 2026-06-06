import type { Endpoint } from '@apis/server/endpoint.models';
import { sampleRoles } from '../access/role.sample';
import { sampleServers } from './server.sample';

const DEFAULT_ENDPOINTS: Endpoint[] = [
    {
        srl: 1,
        serverSrl: sampleServers[0].srl,
        method: 'GET',
        path: '/hello/world',
        roles: sampleRoles,
    },
] as const;

export const sampleEndpoints: Endpoint[] = DEFAULT_ENDPOINTS;
