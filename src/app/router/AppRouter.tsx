import { BrowserRouter, Route, Routes } from "react-router-dom"
import { HomePage } from "../../pages/home/HomePage"
import { VerifyEmailPge } from "../../pages/verify-email/VerifyEmailPage"

export function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/verify-email" element={<VerifyEmailPage />} />
            </Routes>
        </BrowserRouter>
    )
}