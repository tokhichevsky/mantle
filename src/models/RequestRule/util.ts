import { RequestRuleGuard } from './guard';
import type { ExtendedRequestRule, RequestRule } from './type';

export const RequestRuleUtil = {
	getExtended(rules: ExtendedRequestRule[]): ExtendedRequestRule[] {
		return rules.filter((rule) => {
			return RequestRuleGuard.isExtended(rule);
		});
	},
	getBrowser(rules: ExtendedRequestRule[]): RequestRule[] {
		return rules.filter((rule) => {
			return RequestRuleGuard.isBrowser(rule);
		});
	},
};
