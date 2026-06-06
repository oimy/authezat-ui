import { RoleSave } from '@apis/access/role.models';
import type { Endpoint } from '@apis/server/endpoint.models';
import { http, HttpResponse } from 'msw';
import { checkAuditRequest } from '../base/audits.util';
import { HttpResponses } from '../base/responses.constant';
import { sampleEndpoints } from '../server/endpoint.sample';
import { sampleRoleRequests } from './role-request.sample';
import { sampleRoles } from './role.sample';

export default [
    http.get('/api/authezat/v1/server/endpoints/:endpointSrl/roles', async ({ params }) => {
        const endpointSrl: number = Number(params.endpointSrl);
        if (isNaN(endpointSrl)) {
            return HttpResponses[404];
        }
        const endpoint: Endpoint | undefined = sampleEndpoints.find((endpoint) => endpoint.srl === endpointSrl);
        if (!endpoint) {
            return HttpResponses[404];
        }
        return HttpResponse.json(endpoint.roles, {
            status: 200,
        });
    }),
    http.get('/api/authezat/v1/access/roles', async () => {
        return HttpResponse.json(sampleRoles);
    }),
    http.get('/api/authezat/v1/access/roles/self', async ({ request }) => {
        if (!checkAuditRequest(request)) {
            return HttpResponses[422];
        }
        const selfRoleRequestSrls = sampleRoleRequests
            .filter((roleRequest) => roleRequest.userName === 'self')
            .map((roleRequest) => roleRequest.roleSrl);
        return HttpResponse.json(sampleRoles.filter((role) => !selfRoleRequestSrls.includes(role.srl)));
    }),
    http.post('/api/authezat/v1/access/roles', async ({ request }) => {
        if (!checkAuditRequest(request)) {
            return HttpResponses[422];
        }
        const json = (await request.json()) as RoleSave;
        if (!json || !json.name) {
            return HttpResponses[400];
        }
        return HttpResponses[200];
    }),
];
