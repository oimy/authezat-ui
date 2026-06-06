import { Sign } from '@apis/auth/signin.models';
import { http, HttpResponse } from 'msw';
import { sampleSigns } from './signin.samples';

export default [
    http.post('/edge/auth/signin', async ({ request }) => {
        const body = (await request.json()) as Sign;
        console.log(body);
        if (!body) {
            return HttpResponse.json(null, { status: 400 });
        }

        const sign: Sign | undefined = sampleSigns.find((sign) => sign.username === body.username);
        if (!sign) {
            return HttpResponse.json({ username: null }, { status: 403 });
        }
        if (sign.password !== body.password) {
            return HttpResponse.json({ password: null }, { status: 403 });
        }

        const sessionCookie = `session=test; Path=/; HttpOnly; SameSite=Lax`;
        return HttpResponse.json(null, {
            status: 200,
            headers: { 'Set-Cookie': sessionCookie },
        });
    }),
];
