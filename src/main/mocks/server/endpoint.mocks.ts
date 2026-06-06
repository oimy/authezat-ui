import type { EndpointSave } from '@apis/server/endpoint.models';
import { http, HttpResponse } from 'msw';
import { sampleRoles } from '../access/role.sample';
import { checkAuditRequest } from '../base/audits.util';
import { HttpResponses } from '../base/responses.constant';
import { sampleEndpoints } from './endpoint.sample';

export default [
    http.get('/api/authezat/v1/server/servers/:serverSrl/endpoints', async ({ params }) => {
        const serverSrl: number = Number(params.serverSrl);
        if (isNaN(serverSrl)) {
            return HttpResponses[400];
        }

        return HttpResponse.json(sampleEndpoints.filter((endpoint) => endpoint.serverSrl === serverSrl));
    }),
    http.post('/api/authezat/v1/server/servers/:serverSrl/endpoints', async ({ params, request }) => {
        const serverSrl: number = Number(params.serverSrl);
        if (isNaN(serverSrl)) {
            return HttpResponses[400];
        }

        const json = (await request.json()) as EndpointSave;
        if (!json || !json.method || !json.path) {
            return HttpResponses[400];
        }
        return HttpResponses[201];
    }),
    http.post('/api/authezat/v1/server/endpoints/:endpointSrl/roles/:roleSrl', async ({ params, request }) => {
        if (!checkAuditRequest(request)) {
            return HttpResponses[422];
        }
        const endpointSrl: number = Number(params.endpointSrl);
        const roleSrl: number = Number(params.roleSrl);
        if (isNaN(endpointSrl) || isNaN(roleSrl)) {
            return HttpResponses[400];
        }
        const endpoint = sampleEndpoints.find((endpoint) => endpoint.srl === endpointSrl);
        if (!endpoint) {
            return HttpResponses[404];
        }
        const role = sampleRoles.find((role) => role.srl === roleSrl);
        if (!role) {
            return HttpResponses[404];
        }
        endpoint.roles.push(role);
        return HttpResponses[201];
    }),
    http.delete('/api/authezat/v1/server/endpoints/:endpointSrl/roles/:roleSrl', async ({ params, request }) => {
        if (!checkAuditRequest(request)) {
            return HttpResponses[422];
        }
        const endpointSrl: number = Number(params.endpointSrl);
        const roleSrl: number = Number(params.roleSrl);
        if (isNaN(endpointSrl) || isNaN(roleSrl)) {
            return HttpResponses[400];
        }
        const endpoint = sampleEndpoints.find((endpoint) => endpoint.srl === endpointSrl);
        if (!endpoint) {
            return HttpResponses[404];
        }
        const roleIndex = endpoint.roles.findIndex((role) => role.srl === roleSrl);
        if (roleIndex === -1) {
            return HttpResponses[404];
        }
        endpoint.roles.splice(roleIndex, 1);
        return HttpResponses[200];
    }),
];
