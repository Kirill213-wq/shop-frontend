import { useDispatch } from "react-redux";
import { useRegisterMutation } from "../api/authApi";
import type { RegisterFormValues } from "../types/auth";
import { useForm } from "react-hook-form";
import { openAuthModal } from "../model/authModalSlice";
import { getErrorMessage } from "../model/getErrorMessage";
import styles from "./AuthForm.module.css"
import { emailRules, getConfirmPasswordRules, passwordRules } from "../model/validation";

export const RegisterForm = () => {
    const dispatch = useDispatch();
    const [registerUser, { isLoading }] = useRegisterMutation();
    const { register, handleSubmit, getValues, setError,  formState: { errors } } = useForm<RegisterFormValues>();


    const onSubmit = ({ email, password }: RegisterFormValues) =>
        registerUser({ email, password })
            .unwrap()
            .then(() => 
                dispatch(
                    openAuthModal({
                        view: 'login',
                        notice: 'Підтвердіть свій email'
                    }),
                ))

    .catch((error: unknown) => {
        const { status } = error as { status?: unknown };
        setError(status === 409 ? 'email' : 'root', { message: getErrorMessage(error) });

    });
    return(
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
            <label className={styles.field}>
                Email
                <input
                    type="email"
                    {...register('email', {
                        required: emailRules.required,
                        pattern: {
                            value: emailRules.pattern.pattern,
                            message: emailRules.pattern.message,
                        },
                    })}
                />
                {errors.email && <span className={styles.error}>{errors.email?.message}</span>}
            </label>

            <label className={styles.field}>
                password
                <input type="password" {...register('password', passwordRules)}/>
                {errors.password && <span className={styles.error}>{errors.password?.message}</span>}
            </label>

            <label className={styles.field}>
                Повторіть пароль
                <input  type="password" {...register('confirmPassword', getConfirmPasswordRules(() => getValues('password')))}/>
                {errors.confirmPassword && (
                    <span className={styles.error}>{errors.confirmPassword?.message}</span>
                )}
            </label>

            {errors.root && <p className={styles.error}>{errors.root?.message}</p>}
            
            <button type="submit" disabled={ isLoading }>
                Зареєструватися
            </button>

            <button type="button" onClick={() => dispatch(openAuthModal({ view: 'login' }))}>
                Увійти
            </button>
        </form>
    )

}