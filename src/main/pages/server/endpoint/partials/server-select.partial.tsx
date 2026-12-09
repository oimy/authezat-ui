import type { Server } from '@apis/server/server.model';

export default function ServerSelectPartial({
    servers,
    selectedServer,
    onSelectServer,
}: {
    servers: Server[];
    selectedServer?: Server;
    onSelectServer: (server: Server | undefined) => void;
}) {
    return (
        <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-500">
            관리 서버
            <select
                className="min-w-52 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-400"
                value={selectedServer?.srl ?? ''}
                onChange={(event) => {
                    const server = servers.find((item) => item.srl === Number(event.target.value));
                    onSelectServer(server);
                }}
            >
                <option value="">서버 선택</option>
                {servers.map((server) => (
                    <option key={server.srl} value={server.srl}>
                        {server.name}
                    </option>
                ))}
            </select>
        </label>
    );
}
