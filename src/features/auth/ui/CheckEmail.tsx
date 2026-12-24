import { Button } from "../../../shared/ui/button/Button";
import { Message } from "../../../shared/ui/message/Message";
import { useResendVerificationMutation } from "../api/authApi";
import { getErrorMessage } from "../model/getErrorMessage";
import styles from "./AuthForm.module.css";

interface CheckEmailProps {
	email: string;
}

export function CheckEmail({ email }: CheckEmailProps) {
	const [resend, { isLoading, isSuccess, error }] =
		useResendVerificationMutation();

	return (
		<>
			<Message>
				Ми надіслали лист на <b>{email}</b>. Перейдіть за посиланням у листі,
				щоб завершити реєстрацію. Посилання діє 30 хвилин.
			</Message>
			{isSuccess && <Message variant="success">Лист надіслано ще раз</Message>}
			{error && <Message variant="error">{getErrorMessage(error)}</Message>}
			<div className={styles.actions}>
				<Button isLoading={isLoading} onClick={() => resend({ email })}>
					Надіслати ще раз
				</Button>
			</div>
		</>
	);
}
