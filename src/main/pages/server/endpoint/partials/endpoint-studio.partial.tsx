import { postEndpointsByServerSrl } from '@apis/server/endpoint.api';
import { Endpoint, EndpointMethod } from '@apis/server/endpoint.model';
import useRequest from '@hooks/use-request';
import { Api, RequestMethod } from '@utils/api/document.models';
import { ApiDocumentParser } from '@utils/api/document.parser';
import clsx from 'clsx';
import { useState } from 'react';

export default function EndpointStudioPartial({
    serverSrl,
    endpoints,
    onCreate,
}: {
    serverSrl: number;
    endpoints: Endpoint[];
    onCreate: () => void;
}) {
    const [apiDocument, setApiDocument] = useState<string>('');
    const [parsedApis, setParsedApis] = useState<Api[]>([]);
    const [apiDocumentParseError, setApiDocumentParseError] = useState<string>('');

    const [selectedApis, setSelectedApis] = useState<Api[]>([]);

    const handleClickApiDocument = () => {
        let documentJson;
        try {
            documentJson = JSON.parse(apiDocument);
        } catch {
            setApiDocumentParseError('잘못된 JSON 형식입니다.');
            return;
        }

        const apiDocumentParser = new ApiDocumentParser();
        const apis: Api[] = apiDocumentParser.parseApiDocument(documentJson);
        if (!apis) {
            setApiDocumentParseError('API가 없거나, 잘못된 문서 형식입니다.');
            return;
        }

        const newApis = apis
            .filter((api) =>
                endpoints.every((endpoint) => endpoint.path !== api.path || endpoint.method !== api.method),
            )
            .sort((a, b) => a.path.localeCompare(b.path));
        if (newApis.length === 0) {
            console.log('hello');
            setApiDocumentParseError('새로운 API가 없습니다.');
            return;
        }
        setApiDocumentParseError('');
        setSelectedApis([]);
        setParsedApis(newApis);
    };

    const handleClickApi = (api: Api) => {
        if (selectedApis.some((selectedApi) => selectedApi.method === api.method && selectedApi.path === api.path)) {
            setSelectedApis(
                selectedApis.filter(
                    (selectedApi) => selectedApi.method !== api.method || selectedApi.path !== api.path,
                ),
            );
        } else {
            setSelectedApis([...selectedApis, api]);
        }
    };

    const { fetch: fetchPostEndpointsByServerSrl } = useRequest(postEndpointsByServerSrl);
    const convertRequestMethodToEndpointMethod = (method: RequestMethod): EndpointMethod => {
        switch (method) {
            case 'GET':
                return 'GET';
            case 'POST':
                return 'POST';
            case 'PUT':
                return 'PUT';
            case 'PATCH':
                return 'PATCH';
            case 'DELETE':
                return 'DELETE';
        }
        throw Error(`${method}는 지원하지 않는 메소드입니다.`);
    };
    const handleClickCreateApi = () => {
        if (selectedApis.length === 0) return;

        fetchPostEndpointsByServerSrl({
            path: { serverSrl },
            body: selectedApis.map((api) => ({
                method: convertRequestMethodToEndpointMethod(api.method),
                path: api.path,
                detail: api,
            })),
        })
            .then(() => {
                setSelectedApis([]);
                setParsedApis(
                    parsedApis.filter(
                        (parsedApi) =>
                            !selectedApis.some(
                                (selectedApi) =>
                                    selectedApi.path === parsedApi.path && selectedApi.method === parsedApi.method,
                            ),
                    ),
                );
                onCreate();
            })
            .catch((err) => {
                setApiDocumentParseError('API를 추가하지 못했습니다.' + err);
            });
    };

    const getMethodColor = (method: RequestMethod): string => {
        switch (method) {
            case 'GET':
                return '#3B82F6';
            case 'POST':
                return '#10B981';
            case 'PUT':
                return '#EBAA73';
            case 'PATCH':
                return '#B797DC';
            case 'DELETE':
                return '#EF4444';
        }
        return '#333333';
    };

    return (
        <article>
            {parsedApis.length > 0 ? (
                <div className="flex flex-col gap-5">
                    <div className="flex flex-row gap-3">
                        <button className="w-full small is-green" onClick={handleClickCreateApi}>
                            추가하기
                        </button>
                        <button className="small" onClick={() => setParsedApis([])}>
                            다시 하기
                        </button>
                    </div>
                    <table>
                        <thead className={'invisible'}>
                            <tr>
                                <th className={'w-24'}></th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {parsedApis.map((api, index) => (
                                <tr
                                    key={index}
                                    className={clsx(
                                        'cursor-pointer',
                                        selectedApis.some(
                                            (selectedApi) =>
                                                selectedApi.method === api.method && selectedApi.path === api.path,
                                        )
                                            ? 'bg-green-100 hover:bg-green-200'
                                            : 'hover:bg-green-100',
                                    )}
                                    onClick={() => handleClickApi(api)}
                                >
                                    <td>
                                        <p
                                            className={
                                                'w-20 py-1 text-sm text-center text-white font-semibold rounded-full'
                                            }
                                            style={{ backgroundColor: getMethodColor(api.method) }}
                                        >
                                            {api.method}
                                        </p>
                                    </td>
                                    <td>{api.path}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="h-full pb-10 flex flex-col gap-5">
                    <button className="w-full small" disabled={!apiDocument} onClick={handleClickApiDocument}>
                        업데이트 하기
                    </button>
                    {apiDocumentParseError && <p className="text-sm text-red-400">{apiDocumentParseError}</p>}
                    <textarea
                        value={apiDocument}
                        onChange={(e) => setApiDocument(e.target.value)}
                        placeholder="여기에 API 문서를 붙여넣고 업데이트 해보세요"
                        style={{ height: 'calc(100vh - 200px)' }}
                    />
                </div>
            )}
        </article>
    );
}
