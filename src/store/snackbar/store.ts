import { create } from 'zustand/react';
import type { SnackbarStoreState } from './type';

export const useSnackbarStore = create<SnackbarStoreState>(() => ({
	list: [],
}));
