import type { Role } from '@apis/access/role.models';

const DEFAULT_ROLES: Role[] = [
    {
        srl: 1,
        name: 'AUTHEZAT_ADMIN',
    },
    {
        srl: 2,
        name: 'AUTHEZAT_USER',
    },
] as const;

export const sampleRoles: Role[] = DEFAULT_ROLES;
