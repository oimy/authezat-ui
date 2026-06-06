import { RoleRequest } from '@apis/access/role-request.models';

const DEFAULT_ROLE_REQUESTS: RoleRequest[] = [
    {
        srl: 1,
        roleSrl: 1,
        userName: 'self',
        content: 'I want to be an admin.',
        status: 'PENDING',
        accessType: 'ROLE',
    },
];

export const sampleRoleRequests: RoleRequest[] = DEFAULT_ROLE_REQUESTS;
