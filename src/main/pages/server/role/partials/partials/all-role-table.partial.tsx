import { postRoleRequest } from '@apis/access/role-request.api';
import type { Role } from '@apis/access/role.models';
import PlusSvg from '@assets/icon/plus.svg?react';
import SearchSvg from '@assets/icon/search.svg?react';
import useRequest from '@hooks/use-request';
import { useState } from 'react';

export default function AllRoleTablePartial({ roles, onRequest }: { roles: Role[]; onRequest: (role: Role) => void }) {
    const [requestContent, setRequestContent] = useState<string>('');
    const [selectedRole, setSelectedRole] = useState<Role | undefined>();

    const { fetch: fetchPostRoleRequest } = useRequest(postRoleRequest);
    const handleRequest = () => {
        if (!selectedRole) return;
        fetchPostRoleRequest({
            path: { roleSrl: selectedRole.srl },
            body: { accessType: 'ROLE', content: requestContent },
        }).then(() => {
            onRequest(selectedRole);
            setSelectedRole(undefined);
            setRequestContent('');
        });
    };

    return (
        <div>
            <div className="flex justify-between items-center">
                <span className="text-xl">전체 역할</span>
                <div className="w-60 relative">
                    <SearchSvg className="absolute left-3" style={{ top: 'calc(50% - 10px)' }} />
                    <input className="small w-60 pl-9!" type="text" placeholder="이름 검색..." />
                </div>
            </div>
            <table className="w-full">
                <thead>
                    <tr>
                        <th className="w-0">&nbsp;</th>
                        <th>&nbsp;</th>
                        <th className="w-20">&nbsp;</th>
                    </tr>
                </thead>
                <tbody>
                    {roles.map((role) =>
                        role.name === selectedRole?.name ? (
                            <>
                                <tr key={role.name}>
                                    <td></td>
                                    <td className="pl-2.5">{role.name}</td>
                                    <td>
                                        <button
                                            className="small"
                                            onClick={handleRequest}
                                            disabled={!requestContent.trim()}
                                        >
                                            요청하기
                                        </button>
                                    </td>
                                </tr>
                                <tr>
                                    <td></td>
                                    <td colSpan={2}>
                                        <textarea
                                            placeholder="요청 사유를 작성해주세요..."
                                            value={requestContent}
                                            rows={3}
                                            onChange={(e) => setRequestContent(e.target.value)}
                                        />
                                    </td>
                                </tr>
                            </>
                        ) : (
                            <tr
                                key={role.name}
                                className="cursor-pointer"
                                onClick={() => {
                                    setSelectedRole(role);
                                    setRequestContent('');
                                }}
                            >
                                <td>
                                    <PlusSvg width={12} height={12} />
                                </td>
                                <td className="pl-2.5" colSpan={2}>
                                    {role.name}
                                </td>
                            </tr>
                        ),
                    )}
                </tbody>
            </table>
        </div>
    );
}
