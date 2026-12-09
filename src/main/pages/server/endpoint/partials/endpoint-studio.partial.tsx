import { postEndpointsByServerSrl, putEndpointDetail } from '@apis/server/endpoint.api';
import type { Endpoint, EndpointDetailSave, EndpointMethod } from '@apis/server/endpoint.model';
import useRequest from '@hooks/use-request';
import type { Api } from '@utils/api/document.models';
import { ApiDocumentParser } from '@utils/api/document.parser';
import { useState, type Dispatch, type SetStateAction } from 'react';
import { styles } from '../tailwind';

type ParsedMethod = EndpointMethod | 'HEAD' | 'OPTIONS';
const apiKey = (api: Pick<Api, 'method' | 'path'>) => {
    const key = `${api.method}:${api.path}`;
    return key;
};

const methodStyles: Record<EndpointMethod, string> = {
    GET: styles.methodGet,
    POST: styles.methodPost,
    PUT: styles.methodPut,
    PATCH: styles.methodPatch,
    DELETE: styles.methodDelete,
};

const isEndpointMethod = (method: ParsedMethod): method is EndpointMethod =>
    ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(method);

const toEndpointDetailSave = (api: Api): EndpointDetailSave => ({
    tags: api.tags,
    operationId: api.operationId,
    summary: api.summary,
    description: api.description,
    variables: api.variables,
    parameters: api.parameters,
    requestBodies: api.requestBodies,
    responseBodies: api.responseBodies,
});

export default function EndpointStudioPartial({
    serverSrl,
    endpoints,
    onCreate,
}: {
    serverSrl: number;
    endpoints: Endpoint[];
    onCreate: () => Promise<Endpoint[]>;
}) {
    const [apiDocument, setApiDocument] = useState('');
    const [parsedApis, setParsedApis] = useState<Api[]>([]);
    const [selectedCreateKeys, setSelectedCreateKeys] = useState<Set<string>>(new Set());
    const [selectedUpdateKeys, setSelectedUpdateKeys] = useState<Set<string>>(new Set());
    const [error, setError] = useState('');
    const [isPreview, setIsPreview] = useState(false);
    const [isSyncing, setIsSyncing] = useState(false);
    const { fetch: fetchPostEndpointsByServerSrl } = useRequest(postEndpointsByServerSrl);
    const { fetch: fetchPutEndpointDetail } = useRequest(putEndpointDetail);

    const supportedApis = parsedApis.filter((api) => isEndpointMethod(api.method as ParsedMethod));
    const endpointsByKey = new Map(endpoints.map((endpoint) => [apiKey(endpoint), endpoint]));
    const apisToCreate = supportedApis.filter((api) => !endpointsByKey.has(apiKey(api)));
    const apisToUpdate = supportedApis.filter((api) => endpointsByKey.has(apiKey(api)));
    const selectedCreates = apisToCreate.filter((api) => selectedCreateKeys.has(apiKey(api)));
    const selectedUpdates = apisToUpdate.filter((api) => selectedUpdateKeys.has(apiKey(api)));

    const handleParse = () => {
        setError('');
        try {
            const parsedDocument: unknown = JSON.parse(apiDocument);
            if (!parsedDocument || typeof parsedDocument !== 'object' || Array.isArray(parsedDocument)) {
                setError('Swagger / OpenAPI JSON 객체를 입력해 주세요.');
                return;
            }
            const apis = new ApiDocumentParser().parseApiDocument(parsedDocument as Record<string, unknown>);
            if (apis.length === 0) {
                setError('문서에서 지원하는 API 경로를 찾지 못했습니다.');
                return;
            }
            const supported = apis.filter((api) => isEndpointMethod(api.method as ParsedMethod));
            const currentKeys = new Set(endpoints.map(apiKey));
            console.log(currentKeys);
            setParsedApis(supported);
            setSelectedCreateKeys(new Set(supported.filter((api) => !currentKeys.has(apiKey(api))).map(apiKey)));
            setSelectedUpdateKeys(new Set(supported.filter((api) => currentKeys.has(apiKey(api))).map(apiKey)));
            console.log(new Set(supported.filter((api) => !currentKeys.has(apiKey(api))).map(apiKey)));
            console.log(new Set(supported.filter((api) => currentKeys.has(apiKey(api))).map(apiKey)));
            setIsPreview(true);
        } catch {
            setError('JSON 형식을 확인해 주세요. 올바른 Swagger / OpenAPI 문서가 필요합니다.');
        }
    };

    const handleSync = async () => {
        if (selectedCreates.length === 0 && selectedUpdates.length === 0) return;

        setIsSyncing(true);
        setError('');
        try {
            let currentEndpoints = endpoints;
            if (selectedCreates.length > 0) {
                await fetchPostEndpointsByServerSrl({
                    path: { serverSrl },
                    body: selectedCreates.map((api) => ({
                        method: api.method as EndpointMethod,
                        path: api.path,
                        detail: toEndpointDetailSave(api),
                    })),
                });
                currentEndpoints = await onCreate();
            }

            const currentByKey = new Map(currentEndpoints.map((endpoint) => [apiKey(endpoint), endpoint]));
            const updateTasks = selectedUpdates.flatMap((api) => {
                const endpoint = currentByKey.get(apiKey(api));
                return endpoint ? [{ api, endpoint }] : [];
            });
            const createTasks = selectedCreates.flatMap((api) => {
                const endpoint = currentByKey.get(apiKey(api));
                return endpoint ? [{ api, endpoint }] : [];
            });
            const tasks = [...updateTasks, ...createTasks];
            const missingCreatedEndpoints = selectedCreates.length - createTasks.length;
            const results = await Promise.allSettled(
                tasks.map(({ api, endpoint }) =>
                    fetchPutEndpointDetail({
                        path: { endpointSrl: endpoint.srl },
                        body: toEndpointDetailSave(api),
                    }),
                ),
            );
            const savedKeys = new Set(
                tasks.filter((_, index) => results[index].status === 'fulfilled').map(({ api }) => apiKey(api)),
            );
            setParsedApis((current) => current.filter((api) => !savedKeys.has(apiKey(api))));
            setSelectedCreateKeys((current) => new Set([...current].filter((key) => !savedKeys.has(key))));
            setSelectedUpdateKeys((current) => new Set([...current].filter((key) => !savedKeys.has(key))));

            const failedUpdates = results.filter((result) => result.status === 'rejected').length;
            if (missingCreatedEndpoints > 0 || failedUpdates > 0) {
                setError(`${missingCreatedEndpoints + failedUpdates}개 엔드포인트의 상세 정보를 저장하지 못했습니다.`);
            }
        } catch {
            setError('엔드포인트를 동기화하지 못했습니다. 다시 시도해 주세요.');
        } finally {
            setIsSyncing(false);
        }
    };

    const toggleKey = (key: string, setSelected: Dispatch<SetStateAction<Set<string>>>) => {
        setSelected((current) => {
            const next = new Set(current);
            if (next.has(key)) next.delete(key);
            else next.add(key);
            return next;
        });
    };

    const startOver = () => {
        setIsPreview(false);
        setError('');
        setParsedApis([]);
        setSelectedCreateKeys(new Set());
        setSelectedUpdateKeys(new Set());
    };

    const renderApiList = (
        apis: Api[],
        selectedKeys: Set<string>,
        setSelectedKeys: Dispatch<SetStateAction<Set<string>>>,
        actionLabel: string,
    ) => (
        <section className={styles.previewSection}>
            <div className={styles.previewTitle}>
                <span>
                    {actionLabel} · {apis.length}
                </span>
                {apis.length > 0 && (
                    <button
                        type="button"
                        className="text-[10px] text-blue-600"
                        onClick={() =>
                            setSelectedKeys(selectedKeys.size === apis.length ? new Set() : new Set(apis.map(apiKey)))
                        }
                    >
                        {selectedKeys.size === apis.length ? '선택 해제' : '전체 선택'}
                    </button>
                )}
            </div>
            {apis.length > 0 ? (
                <ul className={styles.previewList}>
                    {apis.map((api) => (
                        <li key={apiKey(api)} className={styles.previewRow}>
                            <input
                                type="checkbox"
                                checked={selectedKeys.has(apiKey(api))}
                                onChange={() => toggleKey(apiKey(api), setSelectedKeys)}
                                aria-label={`${api.method} ${api.path} ${actionLabel} 선택`}
                            />
                            <span className={`${styles.methodBadge} ${methodStyles[api.method as EndpointMethod]}`}>
                                {api.method}
                            </span>
                            <span className={styles.path}>{api.path}</span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className={styles.emptyPreview}>해당하는 엔드포인트가 없습니다.</p>
            )}
        </section>
    );

    return (
        <section className={styles.studio}>
            <div className={styles.studioHeader}>
                <div>
                    <h2>Swagger 동기화</h2>
                    <p className={styles.studioSubtitle}>기존 경로는 상세를 수정하고, 새 경로는 생성합니다.</p>
                </div>
                <span className={styles.swaggerMark}>OPENAPI</span>
            </div>

            {isPreview ? (
                <div className={styles.preview}>
                    {renderApiList(apisToCreate, selectedCreateKeys, setSelectedCreateKeys, '생성 대상')}
                    {renderApiList(apisToUpdate, selectedUpdateKeys, setSelectedUpdateKeys, '수정 대상')}
                    <div className={styles.previewActions}>
                        <button
                            type="button"
                            className={styles.primaryButton}
                            disabled={isSyncing || (selectedCreates.length === 0 && selectedUpdates.length === 0)}
                            onClick={handleSync}
                        >
                            {isSyncing
                                ? '동기화 중…'
                                : `선택 항목 동기화 (${selectedCreates.length + selectedUpdates.length})`}
                        </button>
                        <button type="button" className={styles.secondaryButton} onClick={startOver}>
                            다시 입력
                        </button>
                    </div>
                </div>
            ) : (
                <div className="flex min-h-0 flex-1 flex-col">
                    <textarea
                        className={styles.documentInput}
                        value={apiDocument}
                        onChange={(event) => setApiDocument(event.target.value)}
                        placeholder={'{"openapi":"3.0.0","paths":{...}}'}
                        aria-label="Swagger 또는 OpenAPI JSON 문서"
                        spellCheck={false}
                    />
                    <p className={styles.studioHint}>
                        등록된 경로와 메서드는 수정, 새 항목은 생성 대상으로 나누어 표시합니다.
                    </p>
                    {error && (
                        <p className={styles.studioError} role="alert">
                            {error}
                        </p>
                    )}
                    <button
                        type="button"
                        className={`${styles.primaryButton} mt-4 w-full`}
                        disabled={!apiDocument.trim()}
                        onClick={handleParse}
                    >
                        문서 분석하기
                    </button>
                </div>
            )}
            {isPreview && error && (
                <p className={styles.studioError} role="alert">
                    {error}
                </p>
            )}
        </section>
    );
}
