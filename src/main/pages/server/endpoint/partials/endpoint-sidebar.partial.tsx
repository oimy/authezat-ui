import { postRoleEndpoint } from '@apis/access/role-endpoint.api';
import { getRolesByEndpointSrl, getSelfRoles } from '@apis/access/role.api';
import { Role } from '@apis/access/role.models';
import { deleteEndpointRole, postEndpointRole } from '@apis/server/endpoint.api';
import { Endpoint } from '@apis/server/endpoint.models';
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

    const [endpointRoleSrlMap, setEndpointRoleSrlMap] = useState<Record<number, Role>>({});
    const { fetch: fetchGetRolesByEndpointSrl } = useRequest(getRolesByEndpointSrl);
    useEffect(() => {
        if (!endpoint) return;
        fetchGetRolesByEndpointSrl({ path: { endpointSrl: endpoint.srl } }).then((roles) => {
            setEndpointRoleSrlMap(roles.reduce((acc, role) => ({ ...acc, [role.srl]: role }), {}));
            setIsOpen(true);
            setIsFirstOpen(false);
        });
    }, [fetchGetRolesByEndpointSrl, endpoint]);

    const [myRoles, setMyRoles] = useState<Role[]>([]);
    const { fetch: fetchGetSelfRoles } = useRequest(getSelfRoles);
    useMount(() => {
        fetchGetSelfRoles({}).then(setMyRoles);
    });

    const [selectedNewRoleSrl, setSelectedNewRoleSrl] = useState<number>();
    const { fetch: fetchPostEndpointRole } = useRequest(postEndpointRole);
    const { fetch: fetchDeleteEndpointRole } = useRequest(deleteEndpointRole);
    const { fetch: fetchPostRoleEndpoint } = useRequest(postRoleEndpoint);
    const handleAddRole = () => {
        if (!endpoint || !selectedNewRoleSrl) {
            return;
        }
        const selectedRole = myRoles.find((role) => role.srl === selectedNewRoleSrl);
        if (!selectedRole) {
            return;
        }
        fetchPostEndpointRole({ path: { endpointSrl: endpoint.srl, roleSrl: selectedNewRoleSrl } }).then(() => {
            setEndpointRoleSrlMap((prev) => ({ ...prev, [selectedRole.srl]: selectedRole }));
        });
    };
    const handleRemoveRole = (role: Role) => {
        if (!endpoint) {
            return;
        }
        fetchDeleteEndpointRole({ path: { endpointSrl: endpoint.srl, roleSrl: role.srl } }).then(() => {
            const filteredMap = Object.entries(endpointRoleSrlMap).filter(([key]) => Number(key) !== role.srl);
            setEndpointRoleSrlMap(Object.fromEntries(filteredMap));
        });
    };

    const sampleRequestBody =
        '{\n  "name": "string",\n  "description": "string",\n  "method": "string",\n  "path": "string"\n}';

    return (
        <article
            className={clsx(
                'h-full fixed top-0 right-0 bg-white',
                styles.sidebar,
                isFirstOpen ? 'hidden' : isOpen ? styles.open : styles.close,
            )}
        >
            <Sidebar
                title={endpoint?.path || '-'}
                onClose={() => {
                    onClose();
                    setIsOpen(false);
                }}
            >
                <div className="w-full flex flex-col gap-12">
                    <div className="w-full grid grid-cols-2 gap-8 mt-4">
                        <div>
                            <p className={'text-xl font-medium pb-3'}>요청 경로 변수</p>
                            <table className="w-full text-md">
                                <thead>
                                    <tr>
                                        <th>이름</th>
                                        <th className="w-25">자료형</th>
                                        <th className="w-40">설명</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>serverSrl</td>
                                        <td>string</td>
                                        <td className="text-sm text-gray-777">server srl</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div>
                            <p className={'text-xl font-medium pb-3'}>요청 파라미터</p>
                            <table className="w-full text-md">
                                <thead>
                                    <tr>
                                        <th>이름</th>
                                        <th className="w-25">자료형</th>
                                        <th className="w-40">설명</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>afterModifiedAt</td>
                                        <td>date</td>
                                        <td className="text-sm text-gray-777">after modified datetime</td>
                                    </tr>
                                    <tr>
                                        <td>sessionKey</td>
                                        <td>string</td>
                                        <td className="text-sm text-gray-777">session key</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div>
                            <p className={'text-xl font-medium pb-3'}>요청 내용</p>
                            <pre className="text-sm p-3 border border-gray-200 rounded-2xl">{sampleRequestBody}</pre>
                        </div>
                        <div>
                            <p className={'text-xl font-medium pb-3'}>응답 내용</p>
                            <pre className="text-sm p-3 border border-gray-200 rounded-2xl">{sampleRequestBody}</pre>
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
            </Sidebar>
        </article>
    );
}
