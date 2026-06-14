import { RoleRequestSave } from '@apis/access/role-request.model';
import { http, HttpResponse } from 'msw';
import { checkAuditRequest } from '../base/audits.util';
import { parseQuery } from '../base/requests.util';
import { createSimpleResponse } from '../base/responses.util';
import { sampleRoleRequests } from './role-request.sample';
import { sampleRoles } from './role.sample';

export default [
    http.post('/api/authezat/v1/access/roles/:roleSrl/requests', async ({ params, request }) => {
        if (!checkAuditRequest(request)) {
            return createSimpleResponse(422);
        }
        const roleSrl: number = Number(params.roleSrl);
        if (!roleSrl) {
            return createSimpleResponse(400);
        }
        const role = sampleRoles.find((role) => role.srl === roleSrl);
        if (!role) {
            return createSimpleResponse(404);
        }

        const json = (await request.json()) as RoleRequestSave;
        if (!json || !json.accessType || !json.content) {
            return createSimpleResponse(400);
        }
        sampleRoleRequests.push({
            srl: sampleRoleRequests.length + 1,
            roleSrl: role.srl,
            userName: 'yours',
            accessType: json.accessType,
            content: json.content,
            status: 'PENDING',
        });
        return createSimpleResponse(200);
    }),
    http.get('/api/authezat/v1/access/roles/requests/outbound', async ({ request }) => {
        if (!checkAuditRequest(request)) {
            return createSimpleResponse(422);
        }
        const query = parseQuery(request);
        if (!query.statuses || !Array.isArray(query.statuses)) {
            return createSimpleResponse(400);
        }
        if (!query.accessType || typeof query.accessType !== 'string') {
            return createSimpleResponse(400);
        }
        const statuses: string[] = query.statuses;

        return HttpResponse.json(
            sampleRoleRequests.filter(
                (roleRequest) =>
                    roleRequest.accessType === query.accessType &&
                    statuses.includes(roleRequest.status) &&
                    roleRequest.userName &&
                    roleRequest.userName === 'yours',
            ),
        );
    }),
    http.get('/api/authezat/v1/access/roles/requests/inbound', async ({ request }) => {
        if (!checkAuditRequest(request)) {
            return createSimpleResponse(422);
        }
        const query = parseQuery(request);
        if (!query.status || typeof query.status !== 'string') {
            return createSimpleResponse(400);
        }
        if (!query.accessType || typeof query.accessType !== 'string') {
            return createSimpleResponse(400);
        }
        return HttpResponse.json(
            sampleRoleRequests.filter(
                (roleRequest) =>
                    roleRequest.accessType === query.accessType &&
                    query.status === roleRequest.status &&
                    roleRequest.userName &&
                    roleRequest.userName === 'theirs',
            ),
        );
    }),
    http.patch(`/api/authezat/v1/access/roles/requests/:requestSrl/approve`, async ({ params, request }) => {
        if (!checkAuditRequest(request)) {
            return createSimpleResponse(422);
        }
        const requestSrl: number = Number(params.requestSrl);
        if (isNaN(requestSrl)) {
            return createSimpleResponse(400);
        }
        const roleRequest = sampleRoleRequests.find((request) => request.srl === requestSrl);
        if (!roleRequest) {
            return createSimpleResponse(404);
        }
        roleRequest.status = 'APPROVE';
        return createSimpleResponse(200);
    }),
    http.patch(`/api/authezat/v1/access/roles/requests/:requestSrl/reject`, async ({ params, request }) => {
        if (!checkAuditRequest(request)) {
            return createSimpleResponse(422);
        }
        const requestSrl: number = Number(params.requestSrl);
        if (isNaN(requestSrl)) {
            return createSimpleResponse(400);
        }
        const roleRequest = sampleRoleRequests.find((request) => request.srl === requestSrl);
        if (!roleRequest) {
            return createSimpleResponse(404);
        }
        roleRequest.status = 'REJECT';
        return createSimpleResponse(200);
    }),
    http.delete(`/api/authezat/v1/access/roles/requests/:requestSrl`, async ({ params, request }) => {
        if (!checkAuditRequest(request)) {
            return createSimpleResponse(422);
        }
        const requestSrl: number = Number(params.requestSrl);
        if (isNaN(requestSrl)) {
            return createSimpleResponse(400);
        }
        const roleRequestIndex = sampleRoleRequests.findIndex((request) => request.srl === requestSrl);
        if (roleRequestIndex === -1) {
            return createSimpleResponse(404);
        }
        sampleRoleRequests.splice(roleRequestIndex, 1);
        return createSimpleResponse(200);
    }),
];
