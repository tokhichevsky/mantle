import type { ExtendedRequestRuleAction, RequestRuleAction } from '../RequestRuleAction';
import type { RequestRuleCondition } from '../RequestRuleCondition';

export type ExtendedRequestRule = Omit<chrome.declarativeNetRequest.Rule, 'action' | 'condition'> & {
	enabled: boolean;
	action: ExtendedRequestRuleAction;
	condition: RequestRuleCondition;
};

export type RequestRule = Omit<chrome.declarativeNetRequest.Rule, 'action' | 'condition'> & {
	enabled: boolean;
	action: RequestRuleAction;
	condition: RequestRuleCondition;
};
