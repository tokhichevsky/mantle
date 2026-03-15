import { create } from 'zustand/react';
import type { RulesStoreState } from './type';

export const useRulesStore = create<RulesStoreState>(() => ({
	data: [],
}));
