import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Button } from "../../../shared/ui/button/Button";
import { Input } from "../../../shared/ui/input/Input";
import { PasswordInput } from "../../../shared/ui/input/PasswordInput";
import { Message } from "../../../shared/ui/message/Message";
import { useRegisterMutation } from "../api/authApi";
import {
	closeAuthModal,
	openCheckEmail,
	openLogin,
} from "../model/authModalSlice";
import { getErrorMessage } from "../model/getErrorMessage";
import { emailRules, nameRules, newPasswordRules } from "../model/validation";
import type { RegisterValues } from "../types/auth";
import styles from "./AuthForm.module.css";

export function RegisterForm() {
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm<RegisterValues>();
	const [registerUser, { isLoading }] = useRegisterMutation();
	const dispatch = useDispatch();

	async function onSubmit({ firstName, email, password }: RegisterValues) {
		try {
			await registerUser({ firstName, email, password }).unwrap();
			dispatch(openCheckEmail(email.trim()));
		} catch (error) {
			const { status } = error as FetchBaseQueryError;
			if (status === 409) {
				setError("email", { message: "Користувач із таким email вже існує" });
				return;
			}
			setError("root", { message: getErrorMessage(error) });
		}
	}

	return (
		<form noValidate onSubmit={handleSubmit(onSubmit)}>
			<Input
				label="Ім'я"
				placeholder="Введіть ім'я"
				autoComplete="given-name"
				error={errors.firstName?.message}
				{...register("firstName", nameRules)}
			/>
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
				autoComplete="new-password"
				error={errors.password?.message}
				{...register("password", newPasswordRules)}
			/>
			<PasswordInput
				label="Підтвердження пароля"
				placeholder="Повторіть пароль"
				autoComplete="new-password"
				error={errors.confirmPassword?.message}
				{...register("confirmPassword", {
					required: "Повторіть пароль",
					validate: (value, values) =>
						value === values.password || "Паролі не збігаються",
				})}
			/>
			<button
				type="button"
				className={styles.link}
				onClick={() => dispatch(openLogin())}
			>
				Вже є акаунт? Увійти
			</button>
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
					Зареєструватися
				</Button>
			</div>
			<p className={styles.terms}>
				При вході або реєстрації, я підтверджую згоду з умовами{" "}
				<span>публічного договору</span>
			</p>
		</form>
	);
}
