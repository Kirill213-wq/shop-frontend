import { type InputHTMLAttributes, useId } from "react";
import styles from "./Input.module.css";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	label: string;
	error?: string;
	children?: React.ReactNode; // кнопка всередині поля, напр. «показати пароль»
}

export function Input({ label, error, children, ...props }: InputProps) {
	const id = useId();

	return (
		<div className={styles.field}>
			<label htmlFor={id} className={styles.label}>
				{label}
			</label>
			<div className={styles.control}>
				<input
					id={id}
					className={styles.input}
					aria-invalid={Boolean(error)}
					aria-describedby={`${id}-error`}
					{...props}
				/>
				{children}
			</div>
			{error && (
				<p id={`${id}-error`} className={styles.error}>
					{error}
				</p>
			)}
		</div>
	);
}
