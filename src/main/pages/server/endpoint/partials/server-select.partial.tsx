import type { Server } from "@apis/server/models.ts";
import Dropdown from "@components/dropdown/index.tsx";
import { useState } from "react";

export default function ServerSelectPartial({
    servers,
    onSelectServer: onSelectServer,
}: {
    servers: Server[];
    onSelectServer: (server: Server) => void;
}) {
    const [selectedServerSrl, setSelectedServerSrl] = useState<number>();

    return (
        <article className={"w-full h-24 flex justify-start items-end"}>
            <Dropdown
                options={servers.map((server) => ({
                    value: server.srl,
                    label: server.name,
                }))}
                value={selectedServerSrl}
                onSelect={(serverSrl) => {
                    const selectedServer = servers.find((server) => server.srl === serverSrl);
                    if (selectedServer) {
                        setSelectedServerSrl(selectedServer.srl);
                        onSelectServer(selectedServer);
                    }
                }}
                size={"large"}
                placeholder={"서버 선택"}
            />
        </article>
    );
}
