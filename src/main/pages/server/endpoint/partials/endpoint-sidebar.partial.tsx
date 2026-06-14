import { getRolesByEndpointSrl, getSelfRoles } from '@apis/access/role.api';
import { Role } from '@apis/access/role.model';
import { deleteEndpointRole, getEndpointDetail, postEndpointRole } from '@apis/server/endpoint.api';
import { Endpoint, EndpointDetail } from '@apis/server/endpoint.model';
import PlusSvg from '@assets/icon/plus.svg?react';
import XSvg from '@assets/icon/x.svg?react';
import Dropdown from '@components/dropdown';
import Sidebar from '@components/sidebar';
import useMount from '@hooks/use-mount';
import useRequest from '@hooks/use-request';
import clsx from 'clsx';
import { useEffect, useState } from 'react';
import styles from './endpoint-sidebar.module.scss';

export default function EndpointSidebarPartial({ endpoint, onClose }: { endpoint?: Endpoint; onClose: () => void }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isFirstOpen, setIsFirstOpen] = useState(true);

    const [selectedNewRoleSrl, setSelectedNewRoleSrl] = useState<number>();
    const { fetch: fetchPostEndpointRole } = useRequest(postEndpointRole);
    const { fetch: fetchDeleteEndpointRole } = useRequest(deleteEndpointRole);
    const handleAddRole = () => {
        if (!endpoint || !selectedNewRoleSrl) {
            return;
        }
        const selectedRole = myRoles.find((role) => role.srl === selectedNewRoleSrl);
        if (!selectedRole) {
            return;
        }
        fetchPostEndpointRole({ path: { endpointSrl: endpoint.srl, roleSrl: selectedNewRoleSrl } }).then(() => {
            setSelectedNewRoleSrl(undefined);
            setEndpointRoleSrlMap((prev) => ({ ...prev, [selectedRole.srl]: selectedRole }));
        });
    };
    const handleRemoveRole = (role: Role) => {
        if (!endpoint) {
            return;
        }
        if (role.name.endsWith('_SERVER')) {
            alert('서버 고유 역할은 삭제할 수 없어요. 아무도 접근하지 못하니까요!');
            return;
        }
        if (!confirm(`정말로 역할 ${role.name}을 삭제하시겠어요?`)) {
            return;
        }

        fetchDeleteEndpointRole({ path: { endpointSrl: endpoint.srl, roleSrl: role.srl } }).then(() => {
            const filteredMap = Object.entries(endpointRoleSrlMap).filter(([key]) => Number(key) !== role.srl);
            setEndpointRoleSrlMap(Object.fromEntries(filteredMap));
        });
    };

    const [endpointRoleSrlMap, setEndpointRoleSrlMap] = useState<Record<number, Role>>({});
    const { fetch: fetchGetRolesByEndpointSrl } = useRequest(getRolesByEndpointSrl);
    const [endpointDetail, setEndpointDetail] = useState<EndpointDetail>();
    const { fetch: fetchGetEndpointDetail } = useRequest(getEndpointDetail);
    useEffect(() => {
        if (!endpoint) return;
        fetchGetRolesByEndpointSrl({ path: { endpointSrl: endpoint.srl } }).then((roles) => {
            setEndpointRoleSrlMap(roles.reduce((acc, role) => ({ ...acc, [role.srl]: role }), {}));
            setIsOpen(true);
            setIsFirstOpen(false);
            setSelectedNewRoleSrl(undefined);
        });
        fetchGetEndpointDetail({ path: { endpointSrl: endpoint.srl } })
            .then(setEndpointDetail)
            .catch(() => setEndpointDetail(undefined));
    }, [fetchGetRolesByEndpointSrl, endpoint, fetchGetEndpointDetail]);

    const [myRoles, setMyRoles] = useState<Role[]>([]);
    const { fetch: fetchGetSelfRoles } = useRequest(getSelfRoles);
    useMount(() => {
        fetchGetSelfRoles({}).then(setMyRoles);
    });

    return (
        <article
            className={clsx(
                'h-full fixed top-0 right-0 bg-white overflow-y-auto',
                styles.sidebar,
                isFirstOpen ? 'hidden' : endpoint && isOpen ? styles.open : styles.close,
            )}
        >
            <Sidebar
                title={endpoint?.path || '-'}
                onClose={() => {
                    onClose();
                    setIsOpen(false);
                }}
            >
                {endpointDetail && (
                    <div className="w-full flex flex-col gap-8">
                        <div className="w-full flex flex-col gap-2">
                            <div className="flex flex-col gap-2">
                                {endpointDetail.summary && <p className="text-2xl">{endpointDetail.summary}</p>}
                                {endpointDetail.description && (
                                    <p className="text-gray-400">{endpointDetail.description}</p>
                                )}
                            </div>
                            <div className="w-full flex flex-row gap-2">
                                <span className="text-xs px-3 py-1 bg-gray-100 text-gray-400 font-md rounded-full">
                                    {endpointDetail.operationId}
                                </span>
                                {endpointDetail.tags.map((tag) => (
                                    <span className="text-xs px-3 py-1 bg-gray-100 text-gray-400 font-md rounded-full">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="w-full grid grid-cols-2 gap-8">
                            <div>
                                <p className={'text-xl font-medium pb-3'}>요청 경로 변수</p>
                                {endpointDetail.variables.length > 0 && (
                                    <div className="flex flex-col">
                                        <table className="w-full text-md">
                                            <thead>
                                                <tr>
                                                    <th></th>
                                                    <th>이름</th>
                                                    <th className="w-25">자료형</th>
                                                    <th className="w-40">설명</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {endpointDetail.variables.map((variable) => (
                                                    <tr>
                                                        <td>{variable.required ? '*' : ''}</td>
                                                        <td>{variable.name}</td>
                                                        <td className="w-25">{variable.type}</td>
                                                        <td className="w-40 text-xs font-light text-gray-600">
                                                            {variable.description}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                            <div>
                                <p className={'text-xl font-medium pb-3'}>요청 파라미터</p>
                                {endpointDetail.parameters.length > 0 && (
                                    <div className="flex flex-col">
                                        <table className="w-full text-md">
                                            <thead>
                                                <tr>
                                                    <th></th>
                                                    <th>이름</th>
                                                    <th className="w-25">자료형</th>
                                                    <th className="w-40">설명</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {endpointDetail.parameters.map((parameter) => (
                                                    <tr>
                                                        <td>{parameter.required ? '*' : ''}</td>
                                                        <td>{parameter.name}</td>
                                                        <td className="w-25">{parameter.type}</td>
                                                        <td className="w-40 text-xs font-light text-gray-600">
                                                            {parameter.description}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                            <div>
                                <p className={'text-xl font-medium pb-3'}>요청 내용</p>
                                {endpointDetail.requestBodies.map((requestBody) => (
                                    <div className="flex flex-col gap-2">
                                        <p>{requestBody.contentType}</p>
                                        {requestBody.schema && (
                                            <div className="flex flex-col">
                                                <pre className="text-sm p-3 border border-gray-200 rounded-2xl">
                                                    <p className="font-medium py-1 px-3 bg-gray-100 mb-1">
                                                        {requestBody.schema.name} ({requestBody.schema.type})
                                                    </p>
                                                    {JSON.stringify(requestBody.schema.propertyMap, null, 2)}
                                                </pre>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                            <div>
                                <p className={'text-xl font-medium pb-3'}>응답 내용</p>
                                {endpointDetail.responseBodies.map((responseBody) => (
                                    <div className="flex flex-col gap-2">
                                        <p>
                                            <b>{responseBody.status}</b> ({responseBody.description},{' '}
                                            {responseBody.contentType})
                                        </p>
                                        {responseBody.schema && (
                                            <div className="flex flex-col">
                                                <pre className="text-sm p-3 border border-gray-200 rounded-2xl">
                                                    <p className="font-medium py-1 px-3 bg-gray-100 mb-1">
                                                        {responseBody.schema.name} ({responseBody.schema.type})
                                                    </p>
                                                    {JSON.stringify(responseBody.schema.propertyMap, null, 2)}
                                                </pre>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <p className={'text-xl font-medium pb-5'}>역할</p>
                            <ul
                                className="grid gap-4"
                                style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}
                            >
                                {Object.values(endpointRoleSrlMap).map((role) => (
                                    <li
                                        key={role.srl}
                                        className={
                                            'flex flex-row justify-between items-center px-5 py-2.5 border rounded-lg border-gray-300'
                                        }
                                    >
                                        <span className="text-md">{role.name}</span>
                                        <button className="shadow-none p-fit" onClick={() => handleRemoveRole(role)}>
                                            <XSvg />
                                        </button>
                                    </li>
                                ))}
                                <li className="flex flex-row">
                                    <Dropdown
                                        className="whitespace-nowrap"
                                        options={myRoles
                                            .filter((role) => !endpointRoleSrlMap[role.srl])
                                            .map((role) => ({ value: role.srl, label: role.name }))}
                                        value={selectedNewRoleSrl}
                                        onSelect={setSelectedNewRoleSrl}
                                        size="medium"
                                        placeholder="+ 역할 추가하기"
                                    />
                                    {selectedNewRoleSrl && (
                                        <button className="small ml-2" onClick={handleAddRole}>
                                            <PlusSvg className="fill-white mr-1" width={12} />
                                            추가하기
                                        </button>
                                    )}
                                </li>
                            </ul>
                        </div>
                    </div>
                )}
            </Sidebar>
        </article>
    );
}
