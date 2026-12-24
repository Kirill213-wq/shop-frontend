import { useForm } from "react-hook-form";
import { Button } from "../../../shared/ui/button/Button";
import { Input } from "../../../shared/ui/input/Input";
import { Message } from "../../../shared/ui/message/Message";
import { useResendVerificationMutation } from "../api/authApi";
import { getErrorMessage } from "../model/getErrorMessage";
import { emailRules } from "../model/validation";
import type { ResendVerificationRequest } from "../types/auth";
import styles from "./AuthForm.module.css";

// посилання з листа не спрацювало: просимо email і надсилаємо новий лист
export function ResendForm() {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<ResendVerificationRequest>();
	const [resend, { isLoading, isSuccess, error }] =
		useResendVerificationMutation();

	return (
		<form noValidate onSubmit={handleSubmit((data) => resend(data))}>
			<Input
				label="Email"
				type="email"
				placeholder="Введіть email"
				autoComplete="email"
				error={errors.email?.message}
				{...register("email", emailRules)}
			/>
			{isSuccess && (
				<Message variant="success">
					Якщо цей email очікує підтвердження, ми надіслали новий лист
				</Message>
			)}
			{error && <Message variant="error">{getErrorMessage(error)}</Message>}
			<div className={styles.actions}>
				<Button type="submit" isLoading={isLoading}>
					Надіслати новий лист
				</Button>
			</div>
		</form>
	);
}
