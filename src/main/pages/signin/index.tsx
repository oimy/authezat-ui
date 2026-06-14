import { postSignin } from '@apis/auth/signin.api.ts';
import OiaSvg from '@assets/media/oia.svg?react';
import useRequest from '@hooks/use-request.ts';
import clsx from 'clsx';
import { useState } from 'react';
import type { Sign } from '../../apis/auth/signin.model.ts';
import styles from './index.module.scss';

export default function SigninPage() {
    const [sign, setSign] = useState<Sign>({
        username: '',
        password: '',
    });
    const [signError, setSignError] = useState<Sign>();
    const { fetch: fetchPostSignin } = useRequest(postSignin);
    const handleSignin = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        fetchPostSignin({ body: sign })
            .then(() => {
                window.location.href = '/server/endpoint';
            })
            .catch((error) => {
                const json = error.response.data;
                setSignError({
                    username: json.username || false,
                    password: json.password || false,
                });
            });
    };

    return (
        <section className={'flex flex-center flex-col w-full h-full'}>
            <OiaSvg className={styles.logoRotate} width={200} height={200} viewBox="0 0 1444 1448" />
            <article className={clsx('mt-14 pb-20', styles.signinContainer)}>
                <form className="flex flex-col gap-4" onSubmit={handleSignin}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={sign.username}
                        onChange={(e) => {
                            setSignError(undefined);
                            setSign({ ...sign, username: e.target.value });
                        }}
                        aria-invalid={signError && signError.username ? 'true' : 'false'}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={sign.password}
                        onChange={(e) => {
                            setSignError(undefined);
                            setSign({ ...sign, password: e.target.value });
                        }}
                        aria-invalid={signError && signError.password ? 'true' : 'false'}
                    />
                    <button
                        className="w-full"
                        type="submit"
                        disabled={!!signError || sign.username === '' || sign.password === ''}
                    >
                        로그인
                    </button>
                </form>
            </article>
        </section>
    );
}
