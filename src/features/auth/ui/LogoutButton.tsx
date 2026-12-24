import { Button } from "../../../shared/ui/button/Button";
import { useLogoutMutation } from "../api/authApi";

export function LogoutButton() {
	const [logout, { isLoading }] = useLogoutMutation();

	return (
		<Button variant="outline" isLoading={isLoading} onClick={() => logout()}>
			Вийти
		</Button>
	);
}
