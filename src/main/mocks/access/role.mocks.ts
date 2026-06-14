import { RoleSave } from '@apis/access/role.model';
import type { Endpoint } from '@apis/server/endpoint.model';
import { http, HttpResponse } from 'msw';
import { checkAuditRequest } from '../base/audits.util';
import { createSimpleResponse } from '../base/responses.util';
import { sampleEndpoints } from '../server/endpoint.sample';
import { sampleRoles, sampleYoursRoleSrls } from './role.sample';

export default [
    http.get('/api/authezat/v1/server/endpoints/:endpointSrl/roles', async ({ params }) => {
        const endpointSrl: number = Number(params.endpointSrl);
        if (isNaN(endpointSrl)) {
            return createSimpleResponse(404);
        }
        const endpoint: Endpoint | undefined = sampleEndpoints.find((endpoint) => endpoint.srl === endpointSrl);
        if (!endpoint) {
            return createSimpleResponse(404);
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
            return createSimpleResponse(422);
        }
        return HttpResponse.json(sampleRoles.filter((role) => sampleYoursRoleSrls.includes(role.srl)));
    }),
    http.post('/api/authezat/v1/access/roles', async ({ request }) => {
        if (!checkAuditRequest(request)) {
            return createSimpleResponse(422);
        }
        const json = (await request.json()) as RoleSave;
        if (!json || !json.name) {
            return createSimpleResponse(400);
        }
        return createSimpleResponse(200);
    }),
];
