import { RuleActionType } from './type';

export const BROWSER_RULE_ACTION_TYPES = [
	RuleActionType.ALLOW,
	RuleActionType.ALLOW_ALL_REQUESTS,
	RuleActionType.BLOCK,
	RuleActionType.MODIFY_HEADERS,
	RuleActionType.REDIRECT,
	RuleActionType.UPGRADE_SCHEME,
];

export const CUSTOM_RULE_ACTION_TYPES = Object.values(RuleActionType).filter(
	(type) => !BROWSER_RULE_ACTION_TYPES.includes(type),
);
