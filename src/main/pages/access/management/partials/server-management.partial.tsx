import { getInboundRequests, getOutboundRequests } from '@apis/access/role-request.api';
import { RoleRequest } from '@apis/access/role-request.model';
import { getAllRoles, getSelfRoles } from '@apis/access/role.api';
import type { Role } from '@apis/access/role.model';
import useRequest from '@hooks/use-request';
import { useEffect, useState } from 'react';
import AllServerTablePartial from './partials/all-role-table.partial';
import InRoleTablePartial from './partials/in-role-table.partial';
import MyRoleTablePartial from './partials/my-role-table.partial';
import { styles } from '../tailwind';

export interface BoundRole extends Role, RoleRequest {}

export default function ServerManagementPartial({ version }: { version: number }) {
    const [allRoles, setAllRoles] = useState<Role[]>([]);
    const [allRoleSrlMap, setAllRoleSrlMap] = useState<Record<number, Role>>({});
    const [myRoles, setMyRoles] = useState<Role[]>([]);
    const [outboundRequests, setOutboundRequests] = useState<RoleRequest[]>([]);
    const [inboundRequests, setInboundRequests] = useState<RoleRequest[]>([]);
    const [error, setError] = useState('');

    const { fetch: fetchGetAllRoles } = useRequest(getAllRoles);
    const { fetch: fetchGetSelfRoles } = useRequest(getSelfRoles);
    const { fetch: fetchGetOutboundRequests } = useRequest(getOutboundRequests);
    const { fetch: fetchGetInboundRoleRequests } = useRequest(getInboundRequests);
    useEffect(() => {
        let isCurrent = true;
        Promise.all([
            fetchGetAllRoles({}),
            fetchGetSelfRoles({}),
            fetchGetOutboundRequests({ query: { accessType: 'SERVER', statuses: ['PENDING', 'REJECT'] } }),
            fetchGetInboundRoleRequests({ query: { accessType: 'SERVER', status: 'PENDING' } }),
        ])
            .then(([roles, selfRoles, outbound, inbound]) => {
                if (!isCurrent) return;
                const serverRoles = roles.filter((role) => role.name.endsWith('_SERVER'));
                setAllRoles(serverRoles);
                setAllRoleSrlMap(serverRoles.reduce((acc, role) => ({ ...acc, [role.srl]: role }), {}));
                setMyRoles(selfRoles.filter((role) => role.name.endsWith('_SERVER')));
                setOutboundRequests(outbound);
                setInboundRequests(inbound);
                setError('');
            })
            .catch(() => {
                if (isCurrent) setError('서버 정보를 불러오지 못했습니다. 다시 시도해 주세요.');
            });
        return () => {
            isCurrent = false;
        };
    }, [fetchGetAllRoles, fetchGetInboundRoleRequests, fetchGetOutboundRequests, fetchGetSelfRoles, version]);

    const handleRequest = () => {
        fetchGetOutboundRequests({ query: { accessType: 'SERVER', statuses: ['PENDING', 'REJECT'] } })
            .then((requests) => {
                setOutboundRequests(requests);
                setError('');
            })
            .catch(() => setError('보낸 요청을 새로고침하지 못했습니다.'));
    };
    const convertToBoundRole = (request: RoleRequest): BoundRole => {
        const role = allRoleSrlMap[request.roleSrl];
        return {
            ...role,
            ...request,
        };
    };

    const handleRequestAction = () => {
        fetchGetInboundRoleRequests({ query: { accessType: 'SERVER', status: 'PENDING' } })
            .then((requests) => {
                setInboundRequests(requests);
                setError('');
            })
            .catch(() => setError('받은 요청을 새로고침하지 못했습니다.'));
    };
    return (
        <article className={styles.sectionGrid}>
            {error && <p className={styles.gridError} role="alert">{error}</p>}
            <AllServerTablePartial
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
