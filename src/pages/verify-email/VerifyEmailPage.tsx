import { useSearchParams } from "react-router";
import { VerifyEmail } from "../../features/auth/ui/VerifyEmail";

// сюди веде посилання з листа: /verify-email?token=...
export function VerifyEmailPage() {
	const [searchParams] = useSearchParams();

	return <VerifyEmail token={searchParams.get("token") ?? ""} />;
}
