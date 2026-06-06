import { http, HttpResponse } from 'msw';
import { sampleServers } from './server.sample';

export default [
    http.get(`/api/authezat/v1/server/servers`, async () => {
        console.log('hello');
        return HttpResponse.json(sampleServers, {
            status: 200,
        });
    }),
    http.get(`/api/authezat/v1/server/servers/:serverSrl`, async ({ params }) => {
        const serverSrl: number = Number(params.serverSrl);
        if (isNaN(serverSrl)) {
            return HttpResponse.json(null, { status: 404 });
        }

        const server = sampleServers.find((server) => server.srl === serverSrl);
        if (server) {
            return HttpResponse.json(server, {
                status: 200,
            });
        }
        return HttpResponse.json(null, {
            status: 404,
        });
    }),
];
