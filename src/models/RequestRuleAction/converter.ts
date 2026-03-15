import { ModifyHeaderInfoConverter } from '../ModifyHeaderInfo';
import type { RequestRuleAction } from './type.ts';

export const RequestRuleActionConverter = {
	toDeclarativeNetRequestRuleAction(data: RequestRuleAction): chrome.declarativeNetRequest.RuleAction {
		return {
			type: data.type,
			redirect: data.redirect,
			requestHeaders: data.requestHeaders?.map(ModifyHeaderInfoConverter.toDeclarativeNetRequestModifyHeaderInfo),
			responseHeaders: data.responseHeaders?.map(ModifyHeaderInfoConverter.toDeclarativeNetRequestModifyHeaderInfo),
		};
	},
};
