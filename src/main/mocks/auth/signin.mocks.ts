import { Sign } from '@apis/auth/signin.model';
import { http, HttpResponse } from 'msw';
import { sampleSigns } from './signin.sample';

export default [
    http.post('/edge/auth/signin', async ({ request }) => {
        const body = (await request.json()) as Sign;
        if (!body) {
            return HttpResponse.json(null, { status: 400 });
        }

        const sign: Sign | undefined = sampleSigns.find((sign) => sign.username === body.username);
        if (!sign) {
            return HttpResponse.json({ username: true }, { status: 400 });
        }
        if (sign.password !== body.password) {
            return HttpResponse.json({ password: true }, { status: 400 });
        }

        const sessionCookie = `session=test; Path=/; HttpOnly; SameSite=Lax`;
        return HttpResponse.json(null, {
            status: 200,
            headers: { 'Set-Cookie': sessionCookie },
        });
    }),
];
