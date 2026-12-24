import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../../entities/user/model/useAuth";
import { getErrorCode } from "../../../shared/api/getErrorCode";
import { Button } from "../../../shared/ui/button/Button";
import { Message } from "../../../shared/ui/message/Message";
import { Modal } from "../../../shared/ui/modal/Modal";
import { Spinner } from "../../../shared/ui/spinner/Spinner";
import { useVerifyEmailMutation } from "../api/authApi";
import { getErrorMessage } from "../model/getErrorMessage";
import styles from "./AuthForm.module.css";
import { ResendForm } from "./ResendForm";

interface VerifyEmailProps {
	token: string;
}

export function VerifyEmail({ token }: VerifyEmailProps) {
	const [status, setStatus] = useState<"loading" | "success" | "error">(
		"loading",
	);
	const [errorText, setErrorText] = useState("");
	const [canResend, setCanResend] = useState(false);
	const isSent = useRef(false);
	const [verifyEmail] = useVerifyEmailMutation();
	const { isUserLoading } = useAuth();
	const navigate = useNavigate();

	useEffect(() => {
		// токен одноразовий, а StrictMode запускає ефект двічі, тому надсилаємо лише раз
		if (isUserLoading || isSent.current) {
			return;
		}
		isSent.current = true;

		verifyEmail({ token })
			.unwrap()
			.then(() => setStatus("success"))
			.catch((error: FetchBaseQueryError) => {
				if (error.status === 400) {
					const isExpired =
						getErrorCode(error) === "VERIFICATION_TOKEN_EXPIRED";
					setErrorText(
						isExpired
							? "Термін дії посилання минув. Запросіть новий лист"
							: "Посилання недійсне. Запросіть новий лист",
					);
					setCanResend(true);
				} else if (error.status === 409) {
					setErrorText("Цей email уже підтверджено. Увійдіть в акаунт");
				} else {
					setErrorText(getErrorMessage(error));
				}
				setStatus("error");
			});
	}, [isUserLoading, token, verifyEmail]);

	const goHome = () => navigate("/");

	return (
		<Modal isOpen label="Реєстрація" title="Реєстрація" onClose={goHome}>
			{status === "loading" && <Spinner />}
			{status === "success" && (
				<>
					<Message>Акаунт успішно створено!</Message>
					<div className={styles.actions}>
						<Button onClick={goHome}>Перейти на сайт</Button>
					</div>
				</>
			)}
			{status === "error" && (
				<>
					<Message variant="error">{errorText}</Message>
					{canResend && <ResendForm />}
				</>
			)}
		</Modal>
	);
}
