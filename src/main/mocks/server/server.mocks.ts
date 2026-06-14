import { ServerSave } from '@apis/server/server.model';
import { http, HttpResponse } from 'msw';
import { sampleRoles } from '../access/role.sample';
import { checkAuditRequest } from '../base/audits.util';
import { createSimpleResponse } from '../base/responses.util';
import { sampleServers } from './server.sample';

export default [
    http.get(`/api/authezat/v1/server/servers`, async () => {
        return HttpResponse.json(sampleServers, {
            status: 200,
        });
    }),
    http.get(`/api/authezat/v1/server/servers/:serverSrl`, async ({ params }) => {
        const serverSrl: number = Number(params.serverSrl);
        if (isNaN(serverSrl)) {
            return createSimpleResponse(404);
        }

        const server = sampleServers.find((server) => server.srl === serverSrl);
        if (server) {
            return HttpResponse.json(server, {
                status: 200,
            });
        }
        return createSimpleResponse(404);
    }),
    http.post(`/api/authezat/v1/server/servers`, async ({ request }) => {
        if (!checkAuditRequest(request)) {
            return createSimpleResponse(422);
        }
        const serverSave = (await request.json()) as ServerSave;
        if (!serverSave || !serverSave.name || !serverSave.version || !serverSave.url) {
            return createSimpleResponse(400);
        }
        if (sampleServers.some((server) => server.name === serverSave.name && server.version === serverSave.version)) {
            return createSimpleResponse(400);
        }
        sampleServers.push({
            srl: sampleServers.length + 1,
            name: serverSave.name.toLocaleLowerCase(),
            version: serverSave.version,
            url: serverSave.url,
        });
        sampleRoles.push({
            srl: sampleRoles.length + 1,
            name: `${serverSave.name.toUpperCase()}_SERVER`,
        });
        return createSimpleResponse(201);
    }),
];
