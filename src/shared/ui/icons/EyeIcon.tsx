interface EyeIconProps {
	isCrossed: boolean; // перекреслене око = пароль приховано
}

export function EyeIcon({ isCrossed }: EyeIconProps) {
	return (
		<svg
			width="16"
			height="16"
			viewBox="0 0 16 16"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.3"
			strokeLinecap="round"
			aria-hidden="true"
		>
			<path d="M1.3 8C2.8 5 5.1 3.3 8 3.3S13.2 5 14.7 8C13.2 11 10.9 12.7 8 12.7S2.8 11 1.3 8Z" />
			<circle cx="8" cy="8" r="2.6" />
			{isCrossed && <path d="M2.5 13.5L13.5 2.5" />}
		</svg>
	);
}
