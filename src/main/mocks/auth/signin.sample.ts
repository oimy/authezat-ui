import { Sign } from '@apis/auth/signin.model';

const DEFAULT_SIGNS: Sign[] = [
    {
        username: 'a',
        password: 'a',
    },
] as const;

export const sampleSigns = [...DEFAULT_SIGNS];
