import { RoleEndpointSave } from '@apis/access/role-endpoint.model';
import { http } from 'msw';
import { checkAuditRequest } from '../base/audits.util';
import { createSimpleResponse } from '../base/responses.util';

export default [
    http.get('/api/authezat/v1/access/role-endpoints', async ({ request }) => {
        if (!checkAuditRequest(request)) {
            return createSimpleResponse(400);
        }
        const json = (await request.json()) as RoleEndpointSave;
        if (!json || !json.roleSrl || !json.endpointSrl) {
            return createSimpleResponse(400);
        }
        return;
    }),
];
