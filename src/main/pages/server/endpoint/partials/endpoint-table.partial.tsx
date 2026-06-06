import { postEndpointByServerSrl } from '@apis/server/endpoint.api';
import { Endpoint, EndpointMethod, EndpointSave } from '@apis/server/endpoint.models';
import { Server } from '@apis/server/server.models';
import PlusIcon from '@assets/icon/plus.svg?react';
import clsx from 'clsx';
import { useState } from 'react';
import useRequest from '../../../../hooks/use-request';
import styles from './endpoint-table.module.scss';

const INITIAL_ENDPOINT_SAVE: EndpointSave = {
    method: '',
    path: '',
} as const;

export default function EndpointTablePartial({
    server,
    endpoints,
    isOpenSidebar,
    onCreateEndpoint,
    onSelectEndpoint,
}: {
    server: Server;
    endpoints: Endpoint[];
    isOpenSidebar?: boolean;
    onCreateEndpoint: () => void;
    onSelectEndpoint: (endpoint: Endpoint) => void;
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

    const [toggleCreateEndpoint, setToggleCreateEndpoint] = useState(false);
    const handleToggleNewEndpoint = () => {
        setToggleCreateEndpoint(true);
    };

    const [endpointSave, setEndpointSave] = useState<EndpointSave>(INITIAL_ENDPOINT_SAVE);
    const { fetch: fetchPostEndpoint } = useRequest(postEndpointByServerSrl);
    const handleCreateEndpoint = () => {
        if (!server) return;
        if (!endpointSave.method || !endpointSave.path) return;
        fetchPostEndpoint({
            path: { serverSrl: server.srl },
            body: endpointSave,
        }).then(() => {
            setEndpointSave(INITIAL_ENDPOINT_SAVE);
            setToggleCreateEndpoint(false);
            onCreateEndpoint();
        });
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
                                className={styles.endpointRow}
                                onClick={() => onSelectEndpoint(endpoint)}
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
                    {toggleCreateEndpoint ? (
                        <tr>
                            <td className={'px-2'}>
                                <input
                                    className={'small'}
                                    type={'text'}
                                    onChange={(e) =>
                                        setEndpointSave((prev) => ({
                                            ...prev,
                                            method: e.target.value as EndpointMethod,
                                        }))
                                    }
                                />
                            </td>
                            <td className={'pe-4'}>
                                <input
                                    className={'small'}
                                    type={'text'}
                                    onChange={(e) =>
                                        setEndpointSave((prev) => ({
                                            ...prev,
                                            path: e.target.value,
                                        }))
                                    }
                                />
                            </td>
                            <td>
                                <button onClick={handleCreateEndpoint}>
                                    <PlusIcon className={'w-4'} />
                                </button>
                            </td>
                        </tr>
                    ) : (
                        <tr>
                            <td className={'px-4'} colSpan={3}>
                                <button onClick={handleToggleNewEndpoint}>
                                    <PlusIcon className={'w-4'} />
                                </button>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </article>
    );
}
