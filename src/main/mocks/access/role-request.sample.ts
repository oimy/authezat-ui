import { RoleRequest } from '@apis/access/role-request.model';

const DEFAULT_ROLE_REQUESTS: RoleRequest[] = [
    {
        srl: 1,
        roleSrl: 2,
        userName: 'theirs',
        content: 'I want to be an admin.',
        status: 'PENDING',
        accessType: 'ROLE',
    },
    {
        srl: 2,
        roleSrl: 4,
        userName: 'theirs',
        content: 'I want to be part of this server.',
        status: 'PENDING',
        accessType: 'SERVER',
    },
    {
        srl: 3,
        roleSrl: 3,
        userName: 'yours',
        content: 'never.',
        status: 'PENDING',
        accessType: 'ROLE',
    },
    {
        srl: 4,
        roleSrl: 5,
        userName: 'yours',
        content: 'never.',
        status: 'PENDING',
        accessType: 'SERVER',
    },
];

export const sampleRoleRequests: RoleRequest[] = DEFAULT_ROLE_REQUESTS;
