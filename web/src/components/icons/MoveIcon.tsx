import type { JSX } from 'solid-js';

export function MoveIcon(props: JSX.IntrinsicElements['svg']) {
	// <!-- Icon from Material Symbols by Google - https://github.com/google/material-design-icons/blob/master/LICENSE -->
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="1em"
			height="1em"
			viewBox="0 0 24 24"
			role="img"
			aria-label="Move"
			{...props}
		>
			<path
				fill="currentColor"
				d="m12 22l-4-4l1.4-1.4l1.6 1.6v-5.2H5.8l1.6 1.6L6 18l-4-4l4-4l1.4 1.4L5.8 13H11V7.8L9.4 9.4L8 8l4-4l4 4l-1.4 1.4L13 7.8V13h5.2l-1.6-1.6L18 10l4 4l-4 4l-1.4-1.4l1.6-1.6H13v5.2l1.6-1.6L16 18z"
			/>
		</svg>
	);
}
export default MoveIcon;
