import { RequestRuleActionConverter } from '../RequestRuleAction';
import { RequestRuleConditionConverter } from '../RequestRuleCondition';
import type { RequestRule } from './type';

export const RequestRuleConverter = {
	toDeclarativeNetRequestRule(data: RequestRule, index: number): chrome.declarativeNetRequest.Rule {
		return {
			action: RequestRuleActionConverter.toDeclarativeNetRequestRuleAction(data.action),
			condition: RequestRuleConditionConverter.toDeclarativeNetRequestRuleCondition(data.condition),
			id: index + 1,
			priority: data.priority,
		};
	},
};
