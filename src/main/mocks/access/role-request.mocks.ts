import { RoleRequestSave } from '@apis/access/role-request.models';
import { http, HttpResponse } from 'msw';
import { checkAuditRequest } from '../base/audits.util';
import { parseQuery } from '../base/requests.util';
import { HttpResponses } from '../base/responses.constant';
import { sampleRoleRequests } from './role-request.sample';
import { sampleRoles } from './role.sample';

export default [
    http.post('/api/authezat/v1/access/roles/:roleSrl/requests', async ({ params, request }) => {
        if (!checkAuditRequest(request)) {
            return HttpResponses[422];
        }
        const roleSrl: number = Number(params.roleSrl);
        if (!roleSrl) {
            return HttpResponses[400];
        }
        const role = sampleRoles.find((role) => role.srl === roleSrl);
        if (!role) {
            return HttpResponses[404];
        }

        const json = (await request.json()) as RoleRequestSave;
        if (!json || !json.accessType || !json.content) {
            return HttpResponses[400];
        }
        return HttpResponses[200];
    }),
    http.get('/api/authezat/v1/access/roles/requests/outbound', async ({ request }) => {
        if (!checkAuditRequest(request)) {
            return HttpResponses[422];
        }
        const query = parseQuery(request);
        if (!query.statuses || typeof query.statuses !== 'string') {
            return HttpResponses[400];
        }
        const statuses: string[] = query.statuses.split(',');
        return HttpResponse.json(sampleRoleRequests.filter((roleRequest) => statuses.includes(roleRequest.status)));
    }),
    http.get('/api/authezat/v1/access/roles/requests/inbound', async ({ request }) => {
        if (!checkAuditRequest(request)) {
            return HttpResponses[422];
        }
        const query = parseQuery(request);
        if (!query.status || typeof query.status !== 'string') {
            return HttpResponses[400];
        }
        return HttpResponse.json(sampleRoleRequests.filter((roleRequest) => query.status === roleRequest.status));
    }),
    http.patch(`/api/authezat/v1/access/roles/requests/:requestSrl/approve`, async ({ params, request }) => {
        if (!checkAuditRequest(request)) {
            return HttpResponses[422];
        }
        const requestSrl: number = Number(params.requestSrl);
        if (isNaN(requestSrl)) {
            return HttpResponses[400];
        }
        const roleRequest = sampleRoleRequests.find((request) => request.srl === requestSrl);
        if (!roleRequest) {
            return HttpResponses[404];
        }
        roleRequest.status = 'APPROVE';
        return HttpResponses[200];
    }),
    http.patch(`/api/authezat/v1/access/roles/requests/:requestSrl/reject`, async ({ params, request }) => {
        if (!checkAuditRequest(request)) {
            return HttpResponses[422];
        }
        const requestSrl: number = Number(params.requestSrl);
        if (isNaN(requestSrl)) {
            return HttpResponses[400];
        }
        const roleRequest = sampleRoleRequests.find((request) => request.srl === requestSrl);
        if (!roleRequest) {
            return HttpResponses[404];
        }
        roleRequest.status = 'REJECT';
        return HttpResponses[200];
    }),
    http.delete(`/api/authezat/v1/access/roles/requests/:requestSrl`, async ({ params, request }) => {
        if (!checkAuditRequest(request)) {
            return HttpResponses[422];
        }
        const requestSrl: number = Number(params.requestSrl);
        if (isNaN(requestSrl)) {
            return HttpResponses[400];
        }
        const roleRequestIndex = sampleRoleRequests.findIndex((request) => request.srl === requestSrl);
        if (roleRequestIndex === -1) {
            return HttpResponses[404];
        }
        sampleRoleRequests.splice(roleRequestIndex, 1);
        return HttpResponses[200];
    }),
];
