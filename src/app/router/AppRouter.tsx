import { Route, Routes } from "react-router";
import { HomePage } from "../../pages/home/HomePage";
import { VerifyEmailPage } from "../../pages/verify-email/VerifyEmailPage";
import { MainLayout } from "../layouts/MainLayout";

export function AppRouter() {
	return (
		<Routes>
			<Route element={<MainLayout />}>
				<Route index element={<HomePage />} />
				<Route path="/verify-email" element={<VerifyEmailPage />} />
			</Route>
		</Routes>
	);
}
