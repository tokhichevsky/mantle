import { DEFAULT_URL_FILTER } from '@components/RuleForm/constant';
import { browserAPI } from '@lib/BrowserAPI/BrowserAPI';
import { ruleStorage } from '@lib/RuleStorage';
import type { ExtendedRequestRule } from '@models/RequestRule';
import { RuleActionType } from '@models/RequestRuleAction';
import { RuleFilterType } from '@models/RequestRuleCondition';
import type { RequestRuleGroup } from '@models/RequestRuleGroup';
import { RuntimeMessageActionName, RuntimeMessageTypeName } from '@models/RuntimeMessage';
import { ruleMigrationService } from '../RuleMigrationService';

class RuleService {
	constructor() {
		ruleStorage.addEventListener('update', () => {
			browserAPI.runtime.sendMessage({
				type: RuntimeMessageTypeName.MANTLE_EXTENSION,
				action: RuntimeMessageActionName.RULE_STORE_UPDATED,
			});
		});
	}

	async getAllRuleGroups() {
		const groups = await ruleStorage.get();

		return ruleMigrationService.migrate(groups);
	}

	async pushRuleGroup(...ruleGroups: RequestRuleGroup[]) {
		return await ruleStorage.push(...ruleMigrationService.migrate(ruleGroups));
	}

	async createNewRuleGroup(): Promise<RequestRuleGroup> {
		const newRuleGroup: RequestRuleGroup = {
			id: Date.now().toString(32),
			name: 'New rule group',
			description: '',
			rules: [],
			enabled: false,
		};

		await ruleStorage.push(newRuleGroup);

		return newRuleGroup;
	}

	async updateRuleGroup(id: string, updater: RequestRuleGroup | ((prevRules: RequestRuleGroup) => RequestRuleGroup)) {
		return ruleStorage.update(id, updater);
	}

	pushRule(ruleListId: string, rule: ExtendedRequestRule) {
		return ruleStorage.update(ruleListId, (prevState) => ({
			...prevState,
			rules: [...prevState.rules, rule],
		}));
	}

	async createNewRule(ruleListId: string): Promise<ExtendedRequestRule> {
		const newRule: ExtendedRequestRule = {
			action: {
				type: RuleActionType.REDIRECT,
				redirect: {
					url: 'http://localhost:8000',
				},
			},
			condition: {
				filterType: RuleFilterType.URL,
				urlFilter: DEFAULT_URL_FILTER,
			},
			id: Date.now(),
			enabled: false,
		};

		await this.pushRule(ruleListId, newRule);

		return newRule;
	}

	removeRule(ruleListId: string, ruleId: number): Promise<void> {
		return ruleStorage.update(ruleListId, (prevState) => ({
			...prevState,
			rules: prevState.rules.filter((rule) => rule.id !== ruleId),
		}));
	}

	removeRuleGroup(ruleListId: string): Promise<void> {
		return ruleStorage.remove(ruleListId);
	}

	async getEnabledRules() {
		const allRuleLists = await this.getAllRuleGroups();
		const enabledRuleLists = allRuleLists.filter((ruleList) => ruleList.enabled);
		const enabledRules: ExtendedRequestRule[] = [];

		for (const ruleList of enabledRuleLists) {
			enabledRules.push(...ruleList.rules.filter((rule) => rule.enabled));
		}

		return enabledRules;
	}
}

export const ruleService = new RuleService();
