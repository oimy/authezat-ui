import { postRoleRequest } from '@apis/access/role-request.api';
import type { Role } from '@apis/access/role.model';
import SearchSvg from '@assets/icon/search.svg?react';
import useRequest from '@hooks/use-request';
import { useState } from 'react';

export default function AllRoleTablePartial({ roles, onRequest }: { roles: Role[]; onRequest: (role: Role) => void }) {
    const [requestContent, setRequestContent] = useState<string>('');
    const [selectedRole, setSelectedRole] = useState<Role | undefined>();

    const { fetch: fetchPostRoleRequest } = useRequest(postRoleRequest);
    const handleRequest = (role: Role) => {
        if (!selectedRole) return;

        const accessType = role.name.endsWith('_SERVER') ? 'SERVER' : 'ROLE';
        fetchPostRoleRequest({
            path: { roleSrl: selectedRole.srl },
            body: { accessType, content: requestContent },
        }).then(() => {
            onRequest(selectedRole);
            setSelectedRole(undefined);
            setRequestContent('');
        });
    };

    return (
        <div>
            <div className="flex justify-between items-center">
                <span className="text-xl">전체</span>
                <div className="w-60 relative">
                    <SearchSvg className="absolute left-3" style={{ top: 'calc(50% - 10px)' }} />
                    <input className="small w-60 pl-9!" type="text" placeholder="이름 검색..." />
                </div>
            </div>
            <table className="w-full">
                <thead>
                    <tr>
                        <th>&nbsp;</th>
                    </tr>
                </thead>
                <tbody>
                    {roles.map((role) => (
                        <>
                            <tr
                                key={role.srl}
                                className="cursor-pointer hover:bg-gray-100"
                                onClick={() => {
                                    if (!selectedRole) {
                                        setSelectedRole(role);
                                    } else {
                                        setSelectedRole(undefined);
                                    }
                                }}
                            >
                                <td className="pl-2">{role.name}</td>
                            </tr>
                            {selectedRole?.srl === role.srl && (
                                <tr>
                                    <td>
                                        <textarea
                                            placeholder="요청 사유를 작성해주세요..."
                                            value={requestContent}
                                            rows={3}
                                            onChange={(e) => setRequestContent(e.target.value)}
                                        />
                                        <div className="w-full mt-1 flex flex-row gap-2">
                                            <button
                                                className="w-1/2 small is-green"
                                                onClick={() => handleRequest(role)}
                                                disabled={!requestContent.trim()}
                                            >
                                                요청하기
                                            </button>
                                            <button
                                                className="w-1/2 small"
                                                onClick={() => {
                                                    setSelectedRole(undefined);
                                                    setRequestContent('');
                                                }}
                                            >
                                                취소하기
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
