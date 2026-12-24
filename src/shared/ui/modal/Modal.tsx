import type { ReactNode } from "react";
import ReactModal from "react-modal";
import { CloseIcon } from "../icons/CloseIcon";
import styles from "./Modal.module.css";

ReactModal.setAppElement("#root");

interface ModalProps {
	isOpen: boolean;
	label: string; // назва вікна для екранних читачів
	title: ReactNode;
	onClose: () => void;
	children: ReactNode;
}

export function Modal({ isOpen, label, title, onClose, children }: ModalProps) {
	return (
		<ReactModal
			isOpen={isOpen}
			contentLabel={label}
			onRequestClose={onClose}
			className={styles.content}
			overlayClassName={styles.overlay}
		>
			<div className={styles.header}>
				<h2 className={styles.title}>{title}</h2>
				<button
					type="button"
					className={styles.close}
					aria-label="Закрити"
					onClick={onClose}
				>
					<CloseIcon />
				</button>
			</div>
			{children}
		</ReactModal>
	);
}
