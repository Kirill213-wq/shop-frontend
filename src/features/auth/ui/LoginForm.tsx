import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Button } from "../../../shared/ui/button/Button";
import { Input } from "../../../shared/ui/input/Input";
import { PasswordInput } from "../../../shared/ui/input/PasswordInput";
import { Message } from "../../../shared/ui/message/Message";
import { useLoginMutation } from "../api/authApi";
import { closeAuthModal } from "../model/authModalSlice";
import { getErrorMessage } from "../model/getErrorMessage";
import { emailRules } from "../model/validation";
import type { LoginRequest } from "../types/auth";
import styles from "./AuthForm.module.css";

export function LoginForm() {
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm<LoginRequest>();
	const [login, { isLoading }] = useLoginMutation();
	const dispatch = useDispatch();

	async function onSubmit(data: LoginRequest) {
		try {
			await login(data).unwrap();
			dispatch(closeAuthModal());
		} catch (error) {
			const { status } = error as FetchBaseQueryError;
			// 400 = пароль коротший за 8 символів, такого пароля точно немає
			if (status === 401 || status === 400) {
				setError("password", { message: "Неправильний email або пароль" });
				return;
			}
			setError("root", { message: getErrorMessage(error) });
		}
	}

	return (
		<form noValidate onSubmit={handleSubmit(onSubmit)}>
			<Input
				label="Email"
				type="email"
				placeholder="Введіть email"
				autoComplete="email"
				error={errors.email?.message}
				{...register("email", emailRules)}
			/>
			<PasswordInput
				label="Пароль"
				placeholder="Введіть пароль"
				autoComplete="current-password"
				error={errors.password?.message}
				{...register("password", { required: "Введіть пароль" })}
			/>
			<span className={styles.link}>Забули пароль?</span>
			{errors.root && (
				<div className={styles.message}>
					<Message variant="error">{errors.root.message}</Message>
				</div>
			)}
			<div className={styles.actions}>
				<Button variant="outline" onClick={() => dispatch(closeAuthModal())}>
					Скасувати
				</Button>
				<Button type="submit" isLoading={isLoading}>
					Увійти
				</Button>
			</div>
		</form>
	);
}
