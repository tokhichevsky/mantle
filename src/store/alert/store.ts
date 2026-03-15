import { create } from 'zustand/react';
import type { AlertStoreState } from './type';

export const useAlertStore = create<AlertStoreState>(() => ({
	data: null,
}));
