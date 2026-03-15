import { useAppStore } from './store';
import type { AppStoreState } from './type';

export const setIsEnabled = (isEnabled: boolean) => {
	useAppStore.setState({ isEnabled });
};

export const setState = (state: AppStoreState) => useAppStore.setState((prevState) => ({ ...prevState, ...state }));
