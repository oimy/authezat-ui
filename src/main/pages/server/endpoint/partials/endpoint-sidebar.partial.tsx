import type { Role } from "@apis/access/models";
import { getRolesByEndpointSrl } from "@apis/access/role.api";
import type { Endpoint } from "@apis/server/models";
import PlusSvg from "@assets/icon/plus.svg?react";
import XSvg from "@assets/icon/x.svg?react";
import Sidebar from "@components/sidebar";
import useRequest from "@hooks/use-request";
import { useEffect, useState } from "react";

export default function EndpointSidebarPartial({ endpoint, onClose }: { endpoint?: Endpoint; onClose: () => void }) {
    const [isOpenSidebar, setIsOpenSidebar] = useState(endpoint !== undefined);

    const [endpointRoles, setEndpointRoles] = useState<Role[]>([]);
    const { fetch: fetchGetRolesByEndpointSrl } = useRequest(getRolesByEndpointSrl);
    useEffect(() => {
        if (!endpoint) return;
        fetchGetRolesByEndpointSrl({ path: { endpointSrl: endpoint.srl } }).then((roles) => {
            setEndpointRoles(roles);
            setIsOpenSidebar(true);
        });
    }, [fetchGetRolesByEndpointSrl, endpoint]);

    return (
        <Sidebar
            title={endpoint?.path || "-"}
            open={isOpenSidebar}
            onClose={() => {
                onClose();
                setIsOpenSidebar(false);
            }}>
            <article className={"w-full flex flex-col px-10 py-5"}>
                <p className={"text-2xl font-medium pb-5"}>역할</p>
                <ul className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}>
                    {endpointRoles.map((role) => (
                        <li
                            className={
                                "flex flex-row justify-between items-center px-5 py-2.5 border rounded-lg border-gray-300"
                            }>
                            <span className="text-lg">{role.name}</span>
                            <button className="shadow-none p-fit">
                                <XSvg />
                            </button>
                        </li>
                    ))}
                    <li>
                        <button className="w-full h-full p-fit">
                            <PlusSvg className="mr-2" />
                            <span>새로 추가하기</span>
                        </button>
                    </li>
                </ul>
            </article>
        </Sidebar>
    );
}
