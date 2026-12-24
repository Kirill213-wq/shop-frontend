import { useSearchParams } from "react-router-dom"
import { VerifyEmail } from "../../../features/auth/ui/VerifyEmail.js"

export function VerifyEmailPge(){
    const [searchParams] = useSearchParams()
    const token = searchParams.get("token") ?? ""

    return <VerifyEmail token={token} />
}