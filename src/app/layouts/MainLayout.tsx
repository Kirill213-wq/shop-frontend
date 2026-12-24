import type { ReactNode } from "react"

export interface MainLayoutProps {
    children: ReactNode;
    user: { id: number; email: string } | null;
    onLoginClick: () => void;
    onRegisterClick: () => void;
    onLogoutClick: () => void;
}

export function MainLayout({
    children, 
    user, 
    onLoginClick, 
    onRegisterClick, 
    onLogoutClick
}: MainLayoutProps) {
    return (
        <div>
            <header>
                <a href="/">App</a>

                <div>
                    {user ? (
                        <>
                            <span>{user.email}</span>
                            <button type="button" onClick={onLogoutClick}>
                                Вийти з аккаунту
                            </button>
                        </>
                    ) : (
                        <>
                            <button type="button" onClick={onLoginClick}>
                                Увійти
                            </button>
                            <button type="button" onClick={onRegisterClick}>
                                Зареєструватися
                            </button>
                        </>
                    )}
                </div>
            </header>

            <main>{children}</main>
        </div>
    )
}