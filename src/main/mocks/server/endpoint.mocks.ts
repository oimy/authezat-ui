import type { EndpointDetail, EndpointDetailSave, EndpointSave } from '@apis/server/endpoint.model';
import { Server } from '@apis/server/server.model';
import { http, HttpResponse } from 'msw';
import { sampleRoles } from '../access/role.sample';
import { checkAuditRequest } from '../base/audits.util';
import { createSimpleResponse } from '../base/responses.util';
import { sampleEndpointDetails, sampleEndpoints } from './endpoint.sample';
import { sampleServers } from './server.sample';

export default [
    http.get('/api/authezat/v1/server/servers/:serverSrl/endpoints', async ({ params }) => {
        const serverSrl: number = Number(params.serverSrl);
        if (isNaN(serverSrl)) {
            return createSimpleResponse(400);
        }

        return HttpResponse.json(sampleEndpoints.filter((endpoint) => endpoint.serverSrl === serverSrl));
    }),
    http.post('/api/authezat/v1/server/servers/:serverSrl/endpoints/bulk', async ({ params, request }) => {
        const serverSrl: number = Number(params.serverSrl);
        if (isNaN(serverSrl)) {
            return createSimpleResponse(400);
        }
        const server: Server | undefined = sampleServers.find((server) => server.srl === serverSrl);
        if (!server) {
            return createSimpleResponse(404);
        }

        const endpointSaves = (await request.json()) as EndpointSave[];
        if (!endpointSaves || endpointSaves.some((json) => !json.method || !json.path)) {
            return createSimpleResponse(400);
        }
        endpointSaves.forEach((endpointSave: EndpointSave) => {
            const endpointSrl = sampleEndpoints.length + 1;
            sampleEndpoints.push({
                srl: endpointSrl,
                serverSrl: serverSrl,
                method: endpointSave.method,
                path: endpointSave.path,
                roles: sampleRoles.filter((role) => role.name === `${server.name.toUpperCase()}_SERVER`),
            });
            sampleEndpointDetails.push({
                endpointSrl: endpointSrl,
                tags: endpointSave.detail.tags,
                operationId: endpointSave.detail.operationId,
                summary: endpointSave.detail.summary,
                description: endpointSave.detail.description,
                variables: endpointSave.detail.variables,
                parameters: endpointSave.detail.parameters,
                requestBodies: endpointSave.detail.requestBodies,
                responseBodies: endpointSave.detail.responseBodies,
            });
        });
        return createSimpleResponse(201);
    }),
    http.put('/api/authezat/v1/server/endpoints/:endpointSrl/detail', async ({ params, request }) => {
        const endpointSrl = Number(params.endpointSrl);
        if (isNaN(endpointSrl)) {
            return createSimpleResponse(400);
        }
        if (!sampleEndpoints.some((endpoint) => endpoint.srl === endpointSrl)) {
            return createSimpleResponse(404);
        }

        const detailSave = (await request.json()) as EndpointDetailSave;
        if (!detailSave || !detailSave.operationId) {
            return createSimpleResponse(400);
        }

        const detail: EndpointDetail = { endpointSrl, ...detailSave };
        const detailIndex = sampleEndpointDetails.findIndex((item) => item.endpointSrl === endpointSrl);
        if (detailIndex < 0) {
            sampleEndpointDetails.push(detail);
        } else {
            sampleEndpointDetails[detailIndex] = detail;
        }
        return HttpResponse.json(detail, { status: 200 });
    }),
    http.post('/api/authezat/v1/server/endpoints/:endpointSrl/roles/:roleSrl', async ({ params, request }) => {
        if (!checkAuditRequest(request)) {
            return createSimpleResponse(422);
        }
        const endpointSrl: number = Number(params.endpointSrl);
        const roleSrl: number = Number(params.roleSrl);
        if (isNaN(endpointSrl) || isNaN(roleSrl)) {
            return createSimpleResponse(400);
        }
        const endpoint = sampleEndpoints.find((endpoint) => endpoint.srl === endpointSrl);
        if (!endpoint) {
            return createSimpleResponse(404);
        }
        const role = sampleRoles.find((role) => role.srl === roleSrl);
        if (!role) {
            return createSimpleResponse(404);
        }
        endpoint.roles.push(role);
        return createSimpleResponse(201);
    }),
    http.delete('/api/authezat/v1/server/endpoints/:endpointSrl/roles/:roleSrl', async ({ params, request }) => {
        if (!checkAuditRequest(request)) {
            return createSimpleResponse(422);
        }
        const endpointSrl: number = Number(params.endpointSrl);
        const roleSrl: number = Number(params.roleSrl);
        if (isNaN(endpointSrl) || isNaN(roleSrl)) {
            return createSimpleResponse(400);
        }
        const endpoint = sampleEndpoints.find((endpoint) => endpoint.srl === endpointSrl);
        if (!endpoint) {
            return createSimpleResponse(404);
        }
        const roleIndex = endpoint.roles.findIndex((role) => role.srl === roleSrl);
        if (roleIndex === -1) {
            return createSimpleResponse(404);
        }
        endpoint.roles.splice(roleIndex, 1);
        return createSimpleResponse(200);
    }),
    http.get('/api/authezat/v1/server/endpoints/:endpointSrl/detail', async ({ params }) => {
        const endpointSrl: number = Number(params.endpointSrl);
        if (isNaN(endpointSrl)) {
            return createSimpleResponse(400);
        }
        if (!sampleEndpoints.some((endpoint) => endpoint.srl === endpointSrl)) {
            return createSimpleResponse(404);
        }
        const endpointDetail = sampleEndpointDetails.find((detail) => detail.endpointSrl === endpointSrl);
        return HttpResponse.json(endpointDetail ?? null, { status: 200 });
    }),
];
