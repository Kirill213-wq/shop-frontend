// проблема с emailRules

import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux"
import { closeAuthModal, openAuthModal, selectAuthModalNotice } from "../model/authModalSlice";
import type { LoginRequest } from "../types/auth";
import { getErrorMessage } from "../model/getErrorMessage";
import styles from './AuthForm.module.css'
import { emailRules, passwordRules } from "../model/validation";
import { useLoginMutation } from "../api/authApi";

export const LoginForm = () => {
    const dispatch = useDispatch();
    const notice = useSelector(selectAuthModalNotice);
    const [login, { isLoading }] = useLoginMutation();
    const { register, handleSubmit, setError, formState: { errors }} = useForm<LoginRequest>();


const onSubmit = (values: LoginRequest) =>
    login(values)
        .unwrap()
        .then(() => dispatch(closeAuthModal()))
        .catch((error: unknown) => setError('root', { message: getErrorMessage(error) }));

return(
        <form className={ styles.form } onSubmit={ handleSubmit(onSubmit) } noValidate>

            {notice && <p className={ styles.notice }>{ notice }</p>}

            <label className={ styles.field }>
                Email
                <input type="email" {...register('email', emailRules)}/>
            </label>

            <label className={ styles.field }>
                Пароль
                <input type="password" {...register('password', passwordRules)}/>
            </label>

            {errors.root && <p className={ styles.error }>{errors.root.message}</p>}

            <button type="submit" disabled={ isLoading }>
                Увійти
            </button>

            <button type="button" onClick={() => dispatch(openAuthModal({ view: 'register' }))}>
                Зареєструватися
            </button>
        </form>
    );
};