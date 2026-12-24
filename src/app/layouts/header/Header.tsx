import { useDispatch } from "react-redux";
import { Link } from "react-router";
import { useAuth } from "../../../entities/user/model/useAuth";
import { openLogin } from "../../../features/auth/model/authModalSlice";
import { LogoutButton } from "../../../features/auth/ui/LogoutButton";
import { UserIcon } from "../../../shared/ui/icons/UserIcon";
import styles from "./Header.module.css";

export function Header() {
	const { user, isUserLoading } = useAuth();
	const dispatch = useDispatch();

	return (
		<header className={styles.header}>
			<Link to="/" className={styles.logo}>
				Drones
			</Link>
			{user && (
				<div className={styles.user}>
					<span className={styles.name}>{user.firstName ?? user.email}</span>
					<LogoutButton />
				</div>
			)}
			{!user && !isUserLoading && (
				<button
					type="button"
					className={styles.login}
					aria-label="Увійти"
					onClick={() => dispatch(openLogin())}
				>
					<UserIcon />
				</button>
			)}
		</header>
	);
}
