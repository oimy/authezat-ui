import { getEndpointsByServerSrl } from '@apis/server/endpoint.api.ts';
import { Endpoint } from '@apis/server/endpoint.model.ts';
import { getServers } from '@apis/server/server.api.ts';
import type { Server } from '@apis/server/server.model.ts';
import useMount from '@hooks/use-mount.ts';
import useRequest from '@hooks/use-request.ts';
import { useEffect, useState } from 'react';
import EndpointSidebarPartial from './partials/endpoint-sidebar.partial.tsx';
import EndpointStudioPartial from './partials/endpoint-studio.partial.tsx';
import EndpointTablePartial from './partials/endpoint-table.partial.tsx';
import ServerSelectPartial from './partials/server-select.partial.tsx';

export default function EndpointPage() {
    const [servers, setServers] = useState<Server[]>([]);
    const { fetch: fetchGetServers } = useRequest(getServers);
    useMount(() => {
        fetchGetServers({}).then(setServers);
    });

    const [selectedServer, setSelectedServer] = useState<Server>();
    const [endpoints, setEndpoints] = useState<Endpoint[]>([]);
    const { fetch: fetchGetEndpoints } = useRequest(getEndpointsByServerSrl);
    useEffect(() => {
        if (!selectedServer?.srl) return;
        fetchGetEndpoints({ path: { serverSrl: selectedServer.srl } }).then(setEndpoints);
    }, [fetchGetEndpoints, selectedServer?.srl]);

    const [selectedEndpoint, setSelectedEndpoint] = useState<Endpoint>();

    return (
        <section>
            <ServerSelectPartial servers={servers} onSelectServer={setSelectedServer} />
            {selectedServer && (
                <div className="grid grid-cols-2 gap-10" style={{ gridTemplateColumns: '3fr 2fr' }}>
                    <EndpointTablePartial
                        selectedEndpoint={selectedEndpoint}
                        endpoints={endpoints}
                        isOpenSidebar={!!selectedEndpoint}
                        onSelectEndpoint={setSelectedEndpoint}
                        onUnselectEndpoint={() => setSelectedEndpoint(undefined)}
                    />
                    <EndpointStudioPartial
                        serverSrl={selectedServer.srl}
                        endpoints={endpoints}
                        onCreate={() =>
                            fetchGetEndpoints({ path: { serverSrl: selectedServer.srl } }).then(setEndpoints)
                        }
                    />
                </div>
            )}
            {<EndpointSidebarPartial endpoint={selectedEndpoint} onClose={() => setSelectedEndpoint(undefined)} />}
        </section>
    );
}
