import { RoleEndpointSave } from '@apis/access/role-endpoint.models';
import { http } from 'msw';
import { checkAuditRequest } from '../base/audits.util';
import { HttpResponses } from '../base/responses.constant';

export default [
    http.get('/api/authezat/v1/access/role-endpoints', async ({ request }) => {
        if (!checkAuditRequest(request)) {
            return HttpResponses[400];
        }
        const json = (await request.json()) as RoleEndpointSave;
        if (!json || !json.roleSrl || !json.endpointSrl) {
            return HttpResponses[400];
        }
        return;
    }),
];
