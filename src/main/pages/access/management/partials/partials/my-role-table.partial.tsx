import { RequestStatus } from '@apis/access/role-request.model';
import type { Role } from '@apis/access/role.model';
import SearchSvg from '@assets/icon/search.svg?react';
import clsx from 'clsx';
import { useState } from 'react';
import type { BoundRole } from '../role-management.partial';

export interface OutboundRole extends Role {
    status: RequestStatus;
    reason?: string;
}

export default function MyRoleTablePartial({ roles, outboundRoles }: { roles: Role[]; outboundRoles: BoundRole[] }) {
    const [selectedRoleSrls, setSelectedRoleSrls] = useState<number[]>([]);

    return (
        <div>
            <div className="flex justify-between items-center">
                <span className="text-xl">보유</span>
                <div className="w-60 relative">
                    <SearchSvg className="absolute left-3" style={{ top: 'calc(50% - 10px)' }} />
                    <input className="small w-60 pl-9!" type="text" placeholder="이름 검색..." />
                </div>
            </div>
            <table className="w-full">
                <thead>
                    <tr>
                        <th>&nbsp;</th>
                        <th className="w-0">&nbsp;</th>
                    </tr>
                </thead>
                <tbody>
                    {outboundRoles.map((role) => (
                        <>
                            <tr
                                key={role.srl}
                                className="cursor-pointer hover:bg-gray-100"
                                onClick={() => {
                                    if (selectedRoleSrls.includes(role.srl)) {
                                        setSelectedRoleSrls(selectedRoleSrls.filter((srl) => srl !== role.srl));
                                    } else {
                                        setSelectedRoleSrls((prev) => [...prev, role.srl]);
                                    }
                                }}
                            >
                                <td className="pl-2">{role.name}</td>
                                <td className="pr-2 text-right">
                                    <span
                                        className={clsx(
                                            'py-0.5 px-2.5 text-sm whitespace-nowrap text-white rounded-full',
                                            role.status === 'PENDING' && 'bg-dark',
                                            role.status === 'REJECT' && 'bg-red-pastel',
                                        )}
                                    >
                                        {role.status === 'PENDING'
                                            ? '승인 대기중'
                                            : role.status === 'REJECT' && '거절됨'}
                                    </span>
                                </td>
                            </tr>
                            {selectedRoleSrls.includes(role.srl) && (
                                <tr>
                                    <td colSpan={2}>
                                        <textarea className="bg-gray-100" value={role.content} disabled readOnly />
                                    </td>
                                </tr>
                            )}
                        </>
                    ))}
                    {roles.map((role) => (
                        <tr key={role.srl}>
                            <td className="pl-2" colSpan={2}>
                                {role.name}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
