import type { ReactNode } from 'react';
import { useAlertStore } from './store';

export const close = () => {
	useAlertStore.setState((prevState) => ({
		...prevState,
		data: null,
	}));
};

type OpenAlertData = {
	title: ReactNode;
	description?: ReactNode;
	confirmButtonText?: string;
	confirmMode?: 'default' | 'destructive';
};

export const open = (data: OpenAlertData) => {
	return new Promise<'confirm' | 'cancel'>((resolve) => {
		useAlertStore.setState((prevState) => ({
			...prevState,
			data: {
				title: data.title,
				description: data.description,
				onClose: () => {
					close();
					resolve('cancel');
				},
				actions: [
					{
						mode: data.confirmMode ?? 'default',
						title: data.confirmButtonText ?? 'Подтверждаю',
						action: () => {
							resolve('confirm');
						},
					},
					{ mode: 'cancel', title: 'Отмена' },
				],
			},
		}));
	});
};
