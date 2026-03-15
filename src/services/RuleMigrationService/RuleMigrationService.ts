import { getUniqueId } from '../../lib/getUniqueId';
import type { ExtendedRequestRule } from '../../models/RequestRule';
import { RuleFilterType } from '../../models/RequestRuleCondition';
import type { RequestRuleGroup } from '../../models/RequestRuleGroup';
import { RuleResourceType } from '../../models/RequestRuleResource';

const migrateResourceTypes = (rule: ExtendedRequestRule) => {
	if (!rule.condition.resourceTypes) {
		rule.condition.resourceTypes = Object.values(RuleResourceType);
	}
};

const migrateFilterType = (rule: ExtendedRequestRule) => {
	if (!rule.condition.filterType) {
		rule.condition.filterType = rule.condition.regexFilter ? RuleFilterType.REGEX : RuleFilterType.URL;
	}
};

const migrateHeaderId = (rule: ExtendedRequestRule) => {
	if (rule.action.responseHeaders?.length) {
		for (const header of rule.action.responseHeaders) {
			if (!header.id) {
				header.id = getUniqueId();
			}
		}
	}

	if (rule.action.requestHeaders?.length) {
		for (const header of rule.action.requestHeaders) {
			if (!header.id) {
				header.id = getUniqueId();
			}
		}
	}
};

export class RuleMigrationService {
	migrate(groups: RequestRuleGroup[]) {
		for (const group of groups) {
			for (const rule of group.rules) {
				migrateResourceTypes(rule);
				migrateFilterType(rule);
				migrateHeaderId(rule);
			}
		}

		return groups;
	}
}

export const ruleMigrationService = new RuleMigrationService();
