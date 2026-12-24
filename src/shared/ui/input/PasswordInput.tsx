import { type ComponentProps, useState } from "react";
import { EyeIcon } from "../icons/EyeIcon";
import { Input } from "./Input";
import styles from "./PasswordInput.module.css";

type PasswordInputProps = Omit<
	ComponentProps<typeof Input>,
	"type" | "children"
>;

export function PasswordInput(props: PasswordInputProps) {
	const [isVisible, setIsVisible] = useState(false);

	return (
		<Input {...props} type={isVisible ? "text" : "password"}>
			<button
				type="button"
				className={styles.toggle}
				aria-label={isVisible ? "Приховати пароль" : "Показати пароль"}
				onClick={() => setIsVisible(!isVisible)}
			>
				<EyeIcon isCrossed={!isVisible} />
			</button>
		</Input>
	);
}
