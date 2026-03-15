import { Icon16Cancel, Icon16Done } from '@vkontakte/icons';
import { Avatar } from '@vkontakte/vkui';
import type { ReactNode } from 'react';
import { useSnackbarStore } from './store';
import type { SnackbarData } from './type';

let lastId = 0;

const SUCCESS_ICON = (
	<Avatar size={24} style={{ background: 'var(--vkui--color_background_positive)' }}>
		<Icon16Done fill="#fff" width={14} height={14} />
	</Avatar>
);

const ERROR_ICON = (
	<Avatar size={24} style={{ background: 'var(--vkui--color_background_negative)' }}>
		<Icon16Cancel fill="#fff" width={14} height={14} />
	</Avatar>
);

export const close = (id: number) => {
	useSnackbarStore.setState((prevState) => ({
		...prevState,
		list: prevState.list.filter((snackbar) => snackbar.id !== id),
	}));
};

export const open = (data: Omit<SnackbarData, 'id' | 'onClose'>) => {
	const id = ++lastId;
	useSnackbarStore.setState((prevState) => ({
		...prevState,
		list: [...prevState.list, { ...data, id, onClose: () => close(id) }],
	}));
};

export const openSuccess = (message: ReactNode) => {
	open({ message: message, before: SUCCESS_ICON });
};

export const openError = (message: ReactNode) => {
	open({ message: message, before: ERROR_ICON });
};
