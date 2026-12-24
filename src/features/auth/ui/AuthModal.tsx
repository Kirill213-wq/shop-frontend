import { useDispatch, useSelector } from "react-redux";
import { Message } from "../../../shared/ui/message/Message";
import { Modal } from "../../../shared/ui/modal/Modal";
import {
	closeAuthModal,
	openLogin,
	openRegister,
	selectAuthModal,
} from "../model/authModalSlice";
import { AuthTabs } from "./AuthTabs";
import { CheckEmail } from "./CheckEmail";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";

export function AuthModal() {
	const { view, email, notice } = useSelector(selectAuthModal);
	const dispatch = useDispatch();
	const handleClose = () => dispatch(closeAuthModal());

	if (view === "checkEmail") {
		return (
			<Modal
				isOpen
				label="Перевірте пошту"
				title="Перевірте пошту"
				onClose={handleClose}
			>
				<CheckEmail email={email} />
			</Modal>
		);
	}

	return (
		<Modal
			isOpen={view !== null}
			label={view === "register" ? "Реєстрація" : "Авторизація"}
			title={
				view && (
					<AuthTabs
						activeTab={view}
						onChange={(tab) =>
							dispatch(tab === "login" ? openLogin() : openRegister())
						}
					/>
				)
			}
			onClose={handleClose}
		>
			{notice && <Message variant="error">{notice}</Message>}
			{view === "login" && <LoginForm />}
			{view === "register" && <RegisterForm />}
		</Modal>
	);
}
