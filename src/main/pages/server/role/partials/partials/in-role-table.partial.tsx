import { useState } from "react";
import type { BoundRole } from "../role-management.partial";
import SearchSvg from "@assets/icon/search.svg?react";
import useRequest from "@hooks/use-request";
import { patchApproveRequest, patchRejectRequest } from "@apis/access/role-request.api";

export default function InRoleTablePartial({
    inboundRoles,
    onAction,
}: {
    inboundRoles: BoundRole[];
    onAction: () => void;
}) {
    const [selectedRole, setSelectedRole] = useState<BoundRole | undefined>();
    const [reason, setReason] = useState<string>("");

    const { fetch: fetchPatchApproveRequest } = useRequest(patchApproveRequest);
    const { fetch: fetchPatchRejectRequest } = useRequest(patchRejectRequest);

    const handleApprove = (role: BoundRole) => {
        fetchPatchApproveRequest({ path: { requestSrl: role.srl } }).then(onAction);
    };
    const handleReject = (role: BoundRole) => {
        fetchPatchRejectRequest({ path: { requestSrl: role.srl } }).then(onAction);
    };

    return (
        <div>
            <div className="flex justify-between items-center">
                <span className="text-xl">들어온 요청</span>
                <div className="w-60 relative">
                    <SearchSvg className="absolute left-3" style={{ top: "calc(50% - 10px)" }} />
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
                    {inboundRoles.map((role) =>
                        role.srl === selectedRole?.srl ? (
                            <>
                                <tr key={role.name}>
                                    <td>{role.name}</td>
                                    <td className="text-right">
                                        <span className="py-0.5 px-2.5 text-sm whitespace-nowrap">아무나</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td colSpan={2}>
                                        <textarea
                                            className="bg-gray-100"
                                            value={selectedRole.content}
                                            disabled
                                            readOnly
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td colSpan={2}>
                                        <textarea
                                            placeholder="거절 시 사유를 작성해주세요..."
                                            value={reason}
                                            onChange={(e) => setReason(e.target.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td colSpan={2}>
                                        <div className="w-full grid grid-cols-2 gap-3">
                                            <button
                                                className="small is-green"
                                                onClick={() => handleApprove(selectedRole)}
                                            >
                                                승인하기
                                            </button>
                                            <button
                                                className="small is-red"
                                                onClick={() => handleReject(selectedRole)}
                                                disabled={!reason}
                                            >
                                                거절하기
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </>
                        ) : (
                            <tr
                                key={role.srl}
                                className="cursor-pointer hover:bg-gray-50"
                                onClick={() => setSelectedRole(role)}
                            >
                                <td>{role.name}</td>
                                <td className="text-right">
                                    <span className="py-0.5 px-2.5 text-sm whitespace-nowrap">{role.userName}</span>
                                </td>
                            </tr>
                        ),
                    )}
                </tbody>
            </table>
        </div>
    );
}
