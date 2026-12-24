import { Outlet } from "react-router";
import { AuthModal } from "../../features/auth/ui/AuthModal";
import { Header } from "./header/Header";

export function MainLayout() {
	return (
		<>
			<Header />
			<main>
				<Outlet />
			</main>
			<AuthModal />
		</>
	);
}
