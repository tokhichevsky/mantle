import type { ExtendedRequestRule } from '../RequestRule';

export type RequestRuleGroup = {
	id: string;
	name: string;
	description: string;
	rules: ExtendedRequestRule[];
	enabled: boolean;
};
