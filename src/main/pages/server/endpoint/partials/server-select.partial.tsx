import type { Server } from "@apis/server/models.ts";
import Dropdown from "@components/dropdown/index.tsx";

export default function ServerSelectPartial({
    servers,
    onSelectServer: onSelectServer,
}: {
    servers: Server[];
    onSelectServer: (server: Server) => void;
}) {
    return (
        <article className={"w-full h-24 flex justify-start items-bottom"}>
            <Dropdown
                options={servers.map((server) => ({
                    value: server.srl,
                    label: server.name,
                }))}
                size={"large"}
                placeholder={"서버 선택"}
                onSelect={(serverSrl) => {
                    const selectedServer = servers.find((server) => server.srl === serverSrl);
                    if (selectedServer) {
                        onSelectServer(selectedServer);
                    }
                }}
            />
        </article>
    );
}
