import { Endpoint, EndpointMethod } from '@apis/server/endpoint.model';
import clsx from 'clsx';
import styles from './endpoint-table.module.scss';

export default function EndpointTablePartial({
    endpoints,
    selectedEndpoint,
    isOpenSidebar,
    onSelectEndpoint,
    onUnselectEndpoint,
}: {
    endpoints: Endpoint[];
    selectedEndpoint: Endpoint | undefined;
    isOpenSidebar?: boolean;
    onSelectEndpoint: (endpoint: Endpoint) => void;
    onUnselectEndpoint: (endpoint: Endpoint) => void;
}) {
    const getMethodColor = (method: EndpointMethod): string => {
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
        <article className={clsx('w-full flex flex-col gap-2', isOpenSidebar ? styles.move : styles.stay)}>
            <table>
                <thead className={'invisible'}>
                    <tr>
                        <th className={'w-24'}></th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {endpoints
                        .sort((a, b) => a.path.localeCompare(b.path))
                        .map((endpoint) => (
                            <tr
                                key={endpoint.srl}
                                className={clsx(
                                    'cursor-pointer hover:bg-gray-100',
                                    selectedEndpoint?.srl === endpoint.srl && 'bg-yellow-100 hover:bg-yellow-100',
                                )}
                                onClick={() =>
                                    selectedEndpoint && selectedEndpoint.srl === endpoint.srl
                                        ? onUnselectEndpoint(endpoint)
                                        : onSelectEndpoint(endpoint)
                                }
                            >
                                <td>
                                    <p
                                        className={
                                            'w-20 py-1 text-sm text-center text-white font-semibold rounded-full'
                                        }
                                        style={{ backgroundColor: getMethodColor(endpoint.method) }}
                                    >
                                        {endpoint.method}
                                    </p>
                                </td>
                                <td>{endpoint.path}</td>
                            </tr>
                        ))}
                </tbody>
            </table>
        </article>
    );
}
