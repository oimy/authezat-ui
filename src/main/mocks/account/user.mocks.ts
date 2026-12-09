import type { UserModify, UserSave } from '@apis/account/user.model';
import { http, HttpResponse } from 'msw';
import { checkAuditRequest } from '../base/audits.util';
import { createSimpleResponse } from '../base/responses.util';
import { sampleUsers } from './user.sample';

export default [
    http.get('/api/authezat/v1/account/users', () => HttpResponse.json(sampleUsers, { status: 200 })),
    http.post('/api/authezat/v1/account/users', async ({ request }) => {
        if (!checkAuditRequest(request)) return createSimpleResponse(422);

        const payload = (await request.json()) as Partial<UserSave> | null;
        if (
            !payload ||
            typeof payload.username !== 'string' ||
            !payload.username.trim() ||
            typeof payload.password !== 'string' ||
            payload.password.length < 8 ||
            payload.password.length > 64 ||
            typeof payload.name !== 'string' ||
            !payload.name.trim() ||
            typeof payload.email !== 'string' ||
            !payload.email.trim()
        ) {
            return createSimpleResponse(400);
        }

        sampleUsers.push({
            srl: Math.max(0, ...sampleUsers.map((user) => user.srl)) + 1,
            name: payload.name.trim(),
            email: payload.email.trim(),
        });
        return createSimpleResponse(201);
    }),
    http.patch('/api/authezat/v1/account/users/:srl', async ({ params, request }) => {
        if (!checkAuditRequest(request)) return createSimpleResponse(422);

        const userSrl = Number(params.srl);
        const user = sampleUsers.find((candidate) => candidate.srl === userSrl);
        if (!user) return createSimpleResponse(404);

        const payload = (await request.json()) as Partial<UserModify> | null;
        if (
            !payload ||
            typeof payload.name !== 'string' ||
            !payload.name.trim() ||
            typeof payload.email !== 'string' ||
            !payload.email.trim()
        ) {
            return createSimpleResponse(400);
        }

        user.name = payload.name.trim();
        user.email = payload.email.trim();
        return createSimpleResponse(200);
    }),
];
