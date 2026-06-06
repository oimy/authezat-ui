import type { Server } from '@apis/server/server.models';

const DEFAULT_SERVERS: Server[] = [
    {
        srl: 1,
        name: 'authezat',
        url: 'http://localhost:8080',
        version: 1,
    },
] as const;

export const sampleServers: Server[] = DEFAULT_SERVERS;
