import type { RulesStoreState } from './type';

export const getAllRuleGroups = (state: RulesStoreState) => state.data;
export const getRuleGroupByID = (id: string) => (state: RulesStoreState) => state.data.find((item) => item.id === id);
