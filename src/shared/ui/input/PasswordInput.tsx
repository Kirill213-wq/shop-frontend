import { OpenEye } from "../icons/EyeIcon"
import type { ComponentType } from "react"

const OpenEyeComponent = OpenEye as unknown as ComponentType

export function Password(){
    return (
    <div className="password-form">
        <p className="password">Пароль</p>
        <div className="password-input">
        <form action=""></form>
        <OpenEyeComponent />
        </div>
        <p className="forgot-password">Forgot password?</p>
    </div>
    )
}