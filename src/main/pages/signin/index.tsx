import OiaSvg from '@assets/media/oia.svg?react';
import clsx from 'clsx';
import { Form, useForm } from 'react-hook-form';
import type { Sign } from '../../apis/auth/signin.models.ts';
import styles from './index.module.scss';

export default function SigninPage() {
    const { register, control, formState, setError } = useForm<Sign>({ mode: 'onChange' });
    console.log(formState.errors);

    const handleSuccessSignin = () => {
        window.location.href = '/server/endpoint';
    };
    const handleErrorSignin = async ({ response }: { response?: Response }) => {
        if (response && response.status === 403) {
            const json = await response.json();
            if (json.username) {
                setError('username', json.username);
            }
            if (json.password) {
                setError('password', json.password);
            }
        }
    };

    return (
        <section className={'flex flex-center flex-col w-full h-full'}>
            <OiaSvg className={styles.logoRotate} width={200} height={200} viewBox="0 0 1444 1448" />
            <article className={clsx('mt-14 pb-20', styles.signinContainer)}>
                <Form
                    className={'flex flex-col gap-6'}
                    control={control}
                    action={'/edge/auth/signin'}
                    encType={'application/json'}
                    onSuccess={handleSuccessSignin}
                    onError={handleErrorSignin}
                >
                    <input
                        className={'large'}
                        type={'text'}
                        placeholder="이름"
                        autoComplete="username"
                        aria-invalid={!!formState.errors.username}
                        aria-describedby="username-error"
                        disabled={formState.isSubmitting}
                        {...register('username', { required: true })}
                    />
                    <input
                        className={'large'}
                        type={'password'}
                        placeholder={'비밀번호'}
                        disabled={formState.isSubmitting}
                        aria-invalid={!!formState.errors.password}
                        aria-describedby={formState.errors.password?.message}
                        {...register('password', { required: true })}
                    />
                    <button type={'submit'} disabled={!formState.isValid || formState.isSubmitting}>
                        로그인
                    </button>
                </Form>
            </article>
        </section>
    );
}
