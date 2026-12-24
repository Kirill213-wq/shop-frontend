import { MainLayout } from "../../app/layouts/MainLayout.js"

export interafce User {
    id: number;
    email: string;
}

export interface HomePageProps {
    user: User | null;
    onLoginClick: () => void;
    onRegisterClick: () => void;
    onLogoutClick: () => void;
}

export function HomePage({
    user,
    onLoginClick,
    onRegisterClick,
    onLogoutClick
}: HomePageProps) {
    return (
        <MainLayout
            user={user}
            onLoginClick={onLoginClick}
            onRegisterClick={onRegisterClick}
            onLogoutClick={onLogoutClick}
        >
            <h1>Головна</h1>
            <p>{user ? `Ви увійшли як ${user.email}` : "Ви не авторизовані"}</p>
        </MainLayout>
    )
}