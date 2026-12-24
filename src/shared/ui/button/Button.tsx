import type { ButtonHTMLAttributes } from "react";
import { Spinner } from "../spinner/Spinner";
import styles from "./Button.module.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: "primary" | "outline";
	isLoading?: boolean;
}

export function Button({
	variant = "primary",
	isLoading = false,
	disabled,
	children,
	...props
}: ButtonProps) {
	return (
		<button
			type="button"
			className={`${styles.button} ${styles[variant]}`}
			disabled={disabled || isLoading}
			aria-busy={isLoading}
			{...props}
		>
			{isLoading && <Spinner />}
			{children}
		</button>
	);
}
