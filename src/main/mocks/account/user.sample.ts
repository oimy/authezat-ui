import type { User } from '@apis/account/user.model';

const DEFAULT_USERS: User[] = [
    { srl: 1, name: '관리자', email: 'admin@example.com' },
    { srl: 2, name: '운영 담당자', email: 'operator@example.com' },
];

export const sampleUsers: User[] = [...DEFAULT_USERS];
