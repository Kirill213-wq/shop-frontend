import { Spinner } from "../spinner/Spinner"
import { useState } from "react"
import styles from "./Button.module.css"


export function DeclineButton(){
    return(

        <button
            type = "button"
            className="decline-button"
            onClick= {Spinner}>Відмінити</button>
    )
}

export function LogIn(){

    return(
        <button type="button" className="login-button">

        </button>
    )
}
