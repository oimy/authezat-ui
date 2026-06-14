import type { Role } from '@apis/access/role.model';

const DEFAULT_ROLES: Role[] = [
    {
        srl: 1,
        name: 'AUTHEZAT_ADMIN',
    },
    {
        srl: 2,
        name: 'AUTHEZAT_USER',
    },
    {
        srl: 3,
        name: 'AUTHEZAT_GOD',
    },
    {
        srl: 4,
        name: 'AUTHEZAT_SERVER',
    },
    {
        srl: 5,
        name: 'NEVER_SERVER',
    },
    {
        srl: 6,
        name: 'NEVER_ADMIN',
    },
    {
        srl: 7,
        name: 'GOD_SERVER',
    },
] as const;

export const sampleRoles: Role[] = DEFAULT_ROLES;

const DEFAULT_YOURS_ROLE_SRLS: number[] = [1, 2, 4] as const;

export const sampleYoursRoleSrls: number[] = DEFAULT_YOURS_ROLE_SRLS;
