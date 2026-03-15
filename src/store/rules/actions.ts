import type { RequestRuleGroup } from '../../models/RequestRuleGroup';
import { useRulesStore } from './store';

export const setRules = (rules: RequestRuleGroup[]) => {
	useRulesStore.setState({ data: rules });
};
