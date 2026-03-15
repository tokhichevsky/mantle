import { create } from 'zustand/react';
import type { AppStoreState } from './type';

export const useAppStore = create<AppStoreState>(() => ({
	isEnabled: false,
}));
