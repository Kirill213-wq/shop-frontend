import type { ReactNode } from "react";
import styles from "./Message.module.css";

interface MessageProps {
	variant?: "default" | "error" | "success";
	children: ReactNode;
}

export function Message({ variant = "default", children }: MessageProps) {
	return (
		<p
			className={`${styles.message} ${styles[variant]}`}
			role={variant === "error" ? "alert" : "status"}
		>
			{children}
		</p>
	);
}
