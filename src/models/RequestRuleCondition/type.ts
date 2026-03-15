export enum RuleFilterType {
	URL = "url",
	REGEX = "regex",
}

export type RequestRuleCondition =
	chrome.declarativeNetRequest.RuleCondition & {
		filterType: RuleFilterType;
	};
