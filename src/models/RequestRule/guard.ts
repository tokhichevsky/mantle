import { BROWSER_RULE_ACTION_TYPES, CUSTOM_RULE_ACTION_TYPES } from '../RequestRuleAction/constant';
import type { ExtendedRequestRule, RequestRule } from './type';

export const RequestRuleGuard = {
	is(data: unknown): data is RequestRule {
		return (
			typeof data === 'object' &&
			!!data &&
			'enabled' in data &&
			typeof data.enabled === 'boolean' &&
			'action' in data &&
			typeof data.action === 'object' &&
			!!data.action &&
			'type' in data.action &&
			typeof data.action.type === 'string' &&
			'condition' in data &&
			typeof data.condition === 'object' &&
			!!data.condition &&
			'id' in data &&
			typeof data.id === 'number'
		);
	},

	isBrowser(data: unknown): data is RequestRule {
		return RequestRuleGuard.is(data) && BROWSER_RULE_ACTION_TYPES.includes(data.action.type);
	},

	isExtended(data: unknown): data is ExtendedRequestRule {
		return RequestRuleGuard.is(data) && CUSTOM_RULE_ACTION_TYPES.includes(data.action.type);
	},
};
