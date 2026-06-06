import { getInboundRequests, getOutboundRequests } from '@apis/access/role-request.api';
import { RoleRequest } from '@apis/access/role-request.models';
import { getAllRoles, getSelfRoles } from '@apis/access/role.api';
import type { Role } from '@apis/access/role.models';
import useRequest from '@hooks/use-request';
import { useEffect, useState } from 'react';
import AllRoleTablePartial from './partials/all-role-table.partial';
import InRoleTablePartial from './partials/in-role-table.partial';
import MyRoleTablePartial from './partials/my-role-table.partial';

export interface BoundRole extends Role, RoleRequest {}

export default function RoleManagementPartial({ version }: { version: number }) {
    const [allRoles, setAllRoles] = useState<Role[]>([]);
    const [allRoleSrlMap, setAllRoleSrlMap] = useState<Record<number, Role>>({});
    const [myRoles, setMyRoles] = useState<Role[]>([]);
    const [outboundRequests, setOutboundRequests] = useState<RoleRequest[]>([]);
    const [inboundRequests, setInboundRequests] = useState<RoleRequest[]>([]);

    const { fetch: fetchGetAllRoles } = useRequest(getAllRoles);
    const { fetch: fetchGetSelfRoles } = useRequest(getSelfRoles);
    const { fetch: fetchGetOutboundRequests } = useRequest(getOutboundRequests);
    const { fetch: fetchGetInboundRoleRequests } = useRequest(getInboundRequests);
    useEffect(() => {
        if (version < 0) return;

        fetchGetAllRoles({}).then((roles) => {
            setAllRoles(roles);
            setAllRoleSrlMap(roles.reduce((acc, role) => ({ ...acc, [role.srl]: role }), {}));
        });
        fetchGetSelfRoles({}).then(setMyRoles);
        fetchGetOutboundRequests({ query: { statuses: ['PENDING', 'REJECT'] } }).then(setOutboundRequests);
        fetchGetInboundRoleRequests({ query: { status: 'PENDING' } }).then(setInboundRequests);
    }, [fetchGetAllRoles, fetchGetInboundRoleRequests, fetchGetOutboundRequests, fetchGetSelfRoles, version]);

    const handleRequest = () => {
        fetchGetOutboundRequests({ query: { statuses: ['PENDING', 'REJECT'] } }).then(setOutboundRequests);
    };
    const convertToBoundRole = (request: RoleRequest): BoundRole => {
        const role = allRoleSrlMap[request.roleSrl];
        return {
            ...role,
            ...request,
        };
    };

    const handleRequestAction = () => {
        fetchGetInboundRoleRequests({ query: { status: 'PENDING' } }).then(setInboundRequests);
    };
    return (
        <article className="w-full grid grid-cols-3 gap-16">
            <AllRoleTablePartial
                roles={allRoles.filter(
                    (role) =>
                        !myRoles.some((myRole) => myRole.srl === role.srl) &&
                        !outboundRequests.some((request) => request.roleSrl === role.srl),
                )}
                onRequest={handleRequest}
            />
            <MyRoleTablePartial roles={myRoles} outboundRoles={outboundRequests.map(convertToBoundRole)} />
            <InRoleTablePartial inboundRoles={inboundRequests.map(convertToBoundRole)} onAction={handleRequestAction} />
        </article>
    );
}
