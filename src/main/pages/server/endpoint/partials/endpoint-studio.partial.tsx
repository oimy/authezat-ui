import { Endpoint } from '@apis/server/endpoint.models';
import { Api, RequestMethod } from '@utils/api/document.models';
import { parseApiDocument } from '@utils/api/document.util.ts';
import { useState } from 'react';

export default function EndpointStudioPartial({ endpoints }: { endpoints: Endpoint[] }) {
    const [apiDocument, setApiDocument] = useState<string>('');
    const [apis, setApis] = useState<Api[]>([]);

    const handleApiDocument = () => {
        const apis: Api[] = parseApiDocument(JSON.parse(apiDocument));
        setApis(apis);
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
        <article className="flex flex-col gap-5">
            <button className="small" disabled={!apiDocument} onClick={handleApiDocument}>
                업데이트 하기
            </button>
            {apis.length > 0 ? (
                <table>
                    <thead className={'invisible'}>
                        <tr>
                            <th className={'w-24'}></th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {apis
                            .filter((api) =>
                                endpoints.every(
                                    (endpoint) => endpoint.path !== api.path || endpoint.method !== api.method,
                                ),
                            )
                            .sort((a, b) => a.path.localeCompare(b.path))
                            .map((api, index) => (
                                <tr key={index} className="">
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
            ) : (
                <textarea
                    className="h-full"
                    value={apiDocument}
                    onChange={(e) => setApiDocument(e.target.value)}
                    placeholder="여기에 API 문서를 붙여넣고 업데이트 해보세요"
                />
            )}
        </article>
    );
}
