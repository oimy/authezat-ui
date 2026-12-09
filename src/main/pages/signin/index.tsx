import { postSignIn } from '@apis/auth/signin.api.ts';
import OiaSvg from '@assets/media/oia.svg?react';
import useRequest from '@hooks/use-request.ts';
import { useSessionStore } from '@hooks/use-session-store.ts';
import { useState } from 'react';
import type { Sign } from '../../apis/auth/signin.model.ts';

export default function SigninPage() {
    const [sign, setSign] = useState<Sign>({
        username: '',
        password: '',
    });
    const [signError, setSignError] = useState<Sign>();
    const { fetch: fetchPostSignin } = useRequest(postSignIn);
    const handleSignin = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        fetchPostSignin({ body: sign })
            .then((session) => {
                useSessionStore.getState().setSession(session);
                window.location.href = '/';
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
            <OiaSvg className="animate-logo-rotate" width={200} height={200} viewBox="0 0 1444 1448" />
            <article className="mt-14 w-75 pb-20">
                <form className="flex flex-col gap-4" onSubmit={handleSignin}>
                    <input
                        className="p-4 border border-gray-300"
                        type="text"
                        placeholder="사용자 이름"
                        value={sign.username}
                        onChange={(e) => {
                            setSignError(undefined);
                            setSign({ ...sign, username: e.target.value });
                        }}
                        aria-invalid={signError && signError.username ? 'true' : 'false'}
                    />
                    <input
                        className="p-4 border border-gray-300"
                        type="password"
                        placeholder="비밀번호"
                        value={sign.password}
                        onChange={(e) => {
                            setSignError(undefined);
                            setSign({ ...sign, password: e.target.value });
                        }}
                        aria-invalid={signError && signError.password ? 'true' : 'false'}
                    />
                    <button
                        className="inline-flex min-h-9.5 items-center justify-center gap-1.75 rounded-lg border border-transparent bg-[#326fd2] px-3.25 text-xs font-[650] text-white shadow-none disabled:opacity-50"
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
