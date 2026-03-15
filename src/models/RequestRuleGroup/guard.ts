import { RequestRuleGuard } from '../RequestRule';
import type { RequestRuleGroup } from './type';

export const RequestRuleGroupGuard = {
	is(data: unknown): data is RequestRuleGroup {
		return (
			typeof data === 'object' &&
			!!data &&
			'enabled' in data &&
			typeof data.enabled === 'boolean' &&
			'id' in data &&
			typeof data.id === 'string' &&
			'name' in data &&
			typeof data.name === 'string' &&
			!!data.name &&
			'rules' in data &&
			Array.isArray(data.rules) &&
			data.rules.every(RequestRuleGuard.is)
		);
	},
};
