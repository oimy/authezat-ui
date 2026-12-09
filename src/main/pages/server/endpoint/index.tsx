import { getEndpointsByServerSrl } from '@apis/server/endpoint.api.ts';
import type { Endpoint } from '@apis/server/endpoint.model.ts';
import { getServers } from '@apis/server/server.api.ts';
import type { Server } from '@apis/server/server.model.ts';
import SearchSvg from '@assets/icon/search.svg?react';
import useMount from '@hooks/use-mount.ts';
import useRequest from '@hooks/use-request.ts';
import { useCallback, useEffect, useMemo, useState } from 'react';
import EndpointSidebarPartial from './partials/endpoint-sidebar.partial.tsx';
import EndpointStudioPartial from './partials/endpoint-studio.partial.tsx';
import EndpointTablePartial from './partials/endpoint-table.partial.tsx';
import ServerSelectPartial from './partials/server-select.partial.tsx';
import { styles } from './tailwind';

type MethodFilter = 'ALL' | Endpoint['method'];
type EndpointSort = 'method-asc' | 'method-desc' | 'path-asc' | 'path-desc' | 'role-asc' | 'role-desc';

export default function EndpointPage() {
    const [servers, setServers] = useState<Server[]>([]);
    const [selectedServer, setSelectedServer] = useState<Server>();
    const [endpoints, setEndpoints] = useState<Endpoint[]>([]);
    const [selectedEndpoint, setSelectedEndpoint] = useState<Endpoint>();
    const [query, setQuery] = useState('');
    const [methodFilter, setMethodFilter] = useState<MethodFilter>('ALL');
    const [pageError, setPageError] = useState('');
    const { fetch: fetchGetServers } = useRequest(getServers);
    const { fetch: fetchGetEndpoints, loading: isLoadingEndpoints } = useRequest(getEndpointsByServerSrl);
    const [sort, setSort] = useState<EndpointSort>('path-asc');

    useMount(() => {
        fetchGetServers({})
            .then((loadedServers) => {
                setServers(loadedServers);
                if (loadedServers.length === 1) setSelectedServer(loadedServers[0]);
            })
            .catch(() => setPageError('서버 목록을 불러오지 못했습니다.'));
    });

    const loadEndpoints = useCallback(() => {
        if (!selectedServer) return;

        fetchGetEndpoints({ path: { serverSrl: selectedServer.srl } })
            .then(setEndpoints)
            .catch(() => {
                setPageError('엔드포인트 목록을 불러오지 못했습니다. 다시 시도해 주세요.');
            });
    }, [fetchGetEndpoints, selectedServer]);

    useEffect(() => {
        if (!selectedServer) return;

        loadEndpoints();
    }, [fetchGetEndpoints, loadEndpoints, selectedServer]);

    const handleSelectServer = (server: Server | undefined) => {
        setSelectedServer(server);
        setEndpoints([]);
        setSelectedEndpoint(undefined);
        setPageError('');
    };

    const visibleEndpoints = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();
        return [...endpoints]
            .filter((endpoint) => methodFilter === 'ALL' || endpoint.method === methodFilter)
            .filter(
                (endpoint) =>
                    !normalizedQuery ||
                    endpoint.path.toLowerCase().includes(normalizedQuery) ||
                    endpoint.roles.some((role) => role.name.toLowerCase().includes(normalizedQuery)),
            )
            .sort((a, b) => {
                const comparison = sort.startsWith('method-')
                    ? a.method.localeCompare(b.method)
                    : sort.startsWith('path-')
                      ? a.path.localeCompare(b.path)
                      : a.roles.length - b.roles.length;
                const direction = sort.endsWith('-desc') ? -1 : 1;
                return comparison * direction || a.path.localeCompare(b.path) || a.method.localeCompare(b.method);
            });
    }, [endpoints, methodFilter, query, sort]);

    return (
        <section className={styles.page}>
            <header className={styles.pageHeader}>
                <div>
                    <p className={styles.eyebrow}>API CATALOG</p>
                    <h1 className={styles.title}>엔드포인트</h1>
                    <p className={styles.subtitle}>서버의 API 경로와 접근 역할을 한곳에서 관리합니다.</p>
                </div>
                <ServerSelectPartial
                    servers={servers}
                    selectedServer={selectedServer}
                    onSelectServer={handleSelectServer}
                />
            </header>

            {pageError && (
                <p className={styles.pageError} role="alert">
                    {pageError}
                </p>
            )}

            {selectedServer ? (
                <>
                    <div className={styles.summary}>
                        <div className={styles.serverIdentity}>
                            <span className={styles.serverMark}>API</span>
                            <div className="flex flex-col gap-1">
                                <strong className="text-sm text-[#26364d]">{selectedServer.name}</strong>
                                <span className="max-w-107.5 overflow-hidden text-ellipsis whitespace-nowrap text-xs text-[#8290a2]">
                                    {selectedServer.url}
                                </span>
                            </div>
                        </div>
                        <div className={styles.stat}>
                            <strong>{endpoints.length}</strong>
                            <span>등록된 엔드포인트</span>
                        </div>
                        <div className={styles.stat}>
                            <strong>{new Set(endpoints.map((endpoint) => endpoint.method)).size}</strong>
                            <span>사용 중인 메서드</span>
                        </div>
                        <span className={styles.serverVersion}>v{selectedServer.version}</span>
                    </div>

                    <div className={styles.workspace}>
                        <section className={styles.catalog}>
                            <div className={styles.catalogHeader}>
                                <div>
                                    <h2>등록된 API</h2>
                                    <p>엔드포인트를 선택하면 상세 정보와 역할을 확인할 수 있습니다.</p>
                                </div>
                                <span className={styles.count}>{visibleEndpoints.length}개</span>
                            </div>
                            <div className={styles.toolbar}>
                                <label className={styles.search}>
                                    <SearchSvg aria-hidden="true" />
                                    <input
                                        value={query}
                                        onChange={(event) => setQuery(event.target.value)}
                                        placeholder="경로 또는 역할 검색"
                                        aria-label="경로 또는 역할 검색"
                                    />
                                </label>
                                <div className={styles.filters} aria-label="HTTP 메서드 필터">
                                    {(['ALL', 'GET', 'POST', 'PUT', 'PATCH', 'DELETE'] as const).map((method) => (
                                        <button
                                            type="button"
                                            key={method}
                                            className={methodFilter === method ? styles.filterActive : ''}
                                            onClick={() => setMethodFilter(method)}
                                        >
                                            {method === 'ALL' ? '전체' : method}
                                        </button>
                                    ))}
                                </div>
                                <label className={styles.sortControl}>
                                    <span>정렬</span>
                                    <select
                                        className={styles.sortSelect}
                                        value={sort}
                                        onChange={(event) => setSort(event.target.value as EndpointSort)}
                                        aria-label="정렬 기준"
                                    >
                                        <option value="method-asc">메서드 오름차순</option>
                                        <option value="method-desc">메서드 내림차순</option>
                                        <option value="path-asc">경로 오름차순</option>
                                        <option value="path-desc">경로 내림차순</option>
                                        <option value="role-asc">역할 수 오름차순</option>
                                        <option value="role-desc">역할 수 내림차순</option>
                                    </select>
                                </label>
                            </div>
                            <EndpointTablePartial
                                endpoints={visibleEndpoints}
                                selectedEndpoint={selectedEndpoint}
                                isLoading={isLoadingEndpoints}
                                onSelectEndpoint={setSelectedEndpoint}
                            />
                        </section>

                        <EndpointStudioPartial
                            serverSrl={selectedServer.srl}
                            endpoints={endpoints}
                            onCreate={() =>
                                fetchGetEndpoints({ path: { serverSrl: selectedServer.srl } }).then(
                                    (loadedEndpoints) => {
                                        setEndpoints(loadedEndpoints);
                                        return loadedEndpoints;
                                    },
                                )
                            }
                        />
                    </div>
                </>
            ) : (
                <div className={styles.emptyServer}>
                    <span className={styles.emptyIcon}>↗</span>
                    <h2>관리할 서버를 선택하세요</h2>
                    <p>서버를 선택하면 등록된 엔드포인트와 Swagger 가져오기 도구가 표시됩니다.</p>
                    {servers.length === 0 && !pageError && <span>서버 목록을 불러오는 중…</span>}
                </div>
            )}

            <EndpointSidebarPartial
                endpoint={selectedEndpoint}
                onChange={() => loadEndpoints()}
                onClose={() => setSelectedEndpoint(undefined)}
            />
        </section>
    );
}
