import type { Endpoint, EndpointDetail } from '@apis/server/endpoint.model';
import { sampleRoles } from '../access/role.sample';
import { sampleServers } from './server.sample';

const DEFAULT_ENDPOINTS: Endpoint[] = [
    {
        srl: 1,
        serverSrl: sampleServers[0].srl,
        method: 'GET',
        path: '/hello/world',
        roles: sampleRoles.filter((role) => role.name === 'AUTHEZAT_SERVER'),
    },
] as const;

export const sampleEndpoints: Endpoint[] = DEFAULT_ENDPOINTS;

const DEFAULT_ENDPOINT_DETAILS: EndpointDetail[] = [
    {
        endpointSrl: 1,
        tags: ['test'],
        operationId: 'test',
        variables: [],
        parameters: [],
        requestBodies: [],
        responseBodies: [],
    },
] as const;

export const sampleEndpointDetails: EndpointDetail[] = DEFAULT_ENDPOINT_DETAILS;
