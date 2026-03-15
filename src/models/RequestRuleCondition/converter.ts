import { type RequestRuleCondition, RuleFilterType } from './type';

export const RequestRuleConditionConverter = {
	toDeclarativeNetRequestRuleCondition(data: RequestRuleCondition): chrome.declarativeNetRequest.RuleCondition {
		const result = { ...data, filterType: undefined };

		delete result.filterType;

		if (data.filterType === RuleFilterType.REGEX) {
			delete result.urlFilter;
		}

		if (data.filterType === RuleFilterType.URL) {
			delete result.regexFilter;
		}

		return result;
	},
};
