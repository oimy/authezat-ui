import OiaSvg from "@assets/media/oia.svg?react";
import clsx from "clsx";
import { Form, useForm } from "react-hook-form";
import type { Sign } from "../../apis/signin/models.ts";
import styles from "./index.module.scss";

export default function SigninPage() {
    const { register, control, formState, setError } = useForm<Sign>();

    const handleSuccessSignin = () => {
        window.location.href = "/server/endpoint";
    };

    return (
        <section className={"flex flex-center flex-col w-full h-full"}>
            <OiaSvg className={styles.logoRotate} width={200} height={200} viewBox="0 0 1444 1448" />
            <article className={clsx("mt-14 pb-20", styles.signinContainer)}>
                <Form
                    className={"flex flex-col gap-6"}
                    control={control}
                    action={"/edge/auth/signin"}
                    encType={"application/json"}
                    onSuccess={handleSuccessSignin}
                    onError={() => setError("password", { message: "로그인에 실패했습니다" })}
                >
                    <input
                        className={"large"}
                        type={"text"}
                        placeholder={"이름"}
                        autoComplete={"username"}
                        disabled={formState.isSubmitting}
                        {...register("username", { required: true })}
                    />
                    <input
                        className={"large"}
                        type={"password"}
                        placeholder={"비밀번호"}
                        autoComplete={"current-password"}
                        disabled={formState.isSubmitting}
                        aria-invalid={!!formState.errors.password}
                        aria-describedby={formState.errors.password?.message}
                        {...register("password", { required: true })}
                    />
                    <button type={"submit"} disabled={!formState.isValid || formState.isSubmitting}>
                        로그인
                    </button>
                </Form>
            </article>
        </section>
    );
}
