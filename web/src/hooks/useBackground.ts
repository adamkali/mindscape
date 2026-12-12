import { createMemo } from 'solid-js';
import { useBackground as useBackgroundContext } from '@/contexts/BackgroundContext';

export const useBackground = useBackgroundContext;

export const useBackgroundStyle = () => {
	const { currentBackground } = useBackground();

	return createMemo(() => ({
		'background-image': `url(${currentBackground()})`,
		'background-size': 'cover',
		'background-position': 'center center',
		'background-repeat': 'no-repeat',
		'background-attachment': 'scroll',
	}));
};

export const useBackgroundClass = () => {
	const { currentBackground } = useBackground();

	return createMemo(() =>
		currentBackground()
			? 'min-h-dvh bg-background'
			: 'min-h-dvh bg-background bg-gray-900',
	);
};
