import { InjectingScriptMode, InjectingScriptOrder } from '../../models/InjectingScript';
import { ModifyTransformType } from '../../models/ModifyFetch';
import type { ExtendedRequestRule } from '../../models/RequestRule';
import { RequestRuleUtil } from '../../models/RequestRule/util';
import { RuleActionType } from '../../models/RequestRuleAction';
import { RuleFilterType } from '../../models/RequestRuleCondition';
import { appService } from '../AppService';
import { ruleService } from '../RuleService';
import { scriptExecutor } from '../ScriptExecutor';
import fetchCode from './fetch.js?raw';

export class CustomRuleMatcher {
	async getExtendedRules() {
		const enabledRules = await ruleService.getEnabledRules();

		return RequestRuleUtil.getExtended(enabledRules);
	}

	async refreshConfig(extendedRules: ExtendedRequestRule[]) {
		const modifyRules = extendedRules.filter((rule: ExtendedRequestRule) => rule.action.type === RuleActionType.MODIFY);

		const injectingScriptRules = extendedRules.filter(
			(rule: ExtendedRequestRule) => rule.action.type === RuleActionType.INJECT_SCRIPT,
		);

		const initialCode = `
				window["_mantle_"] = {
					modifyRules: [
						${modifyRules
							.map((rule) => {
								return `{
									id: ${rule.id},
									condition: {
										filterType: "${rule.condition.filterType}",
										urlFilter: ${rule.condition.urlFilter ? `"${rule.condition.urlFilter}"` : 'undefined'},
										regexFilter: ${rule.condition.regexFilter ? `"${rule.condition.regexFilter}"` : 'undefined'},
									},
									action: {
										handle: ${rule.action.modifyFetchInfo?.transformType === ModifyTransformType.APPLY_JAVASCRIPT ? rule.action.modifyFetchInfo?.value : 'undefined'},
										body: ${rule.action.modifyFetchInfo?.transformType === ModifyTransformType.JSON ? `${JSON.stringify(rule.action.modifyFetchInfo?.value)}` : 'undefined'},
										status: ${rule.action.modifyFetchInfo?.status ?? 200},
										targetType: "${rule.action.modifyFetchInfo?.targetType}",
										fetchType: "${rule.action.modifyFetchInfo?.fetchType}",
										transformType: "${rule.action.modifyFetchInfo?.transformType}",
										method: "${rule.action.modifyFetchInfo?.method ?? 'post'}"
									},
								},`;
							})
							.join('\n')}
					],
					injectingScriptRules: [
						${injectingScriptRules
							.map((rule) => {
								return `{
										id: ${rule.id},
										condition: {
											filterType: "${rule.condition.filterType}",
											urlFilter: ${rule.condition.urlFilter ? `"${rule.condition.urlFilter}"` : 'undefined'},
											regexFilter: ${rule.condition.regexFilter ? `"${rule.condition.regexFilter}"` : 'undefined'},
										},
										action: {
											order: "${rule.action.injectingScript?.order ?? 'DEFAULT'}",
											mode: "${rule.action.injectingScript?.mode ?? 'CODE'}",
										},
									},`;
							})
							.join('\n')}
					]
				}
		`;

		return scriptExecutor.executeEverywhere({ code: initialCode, defer: false, async: false });
	}

	async refreshFetch() {
		return scriptExecutor.executeEverywhere({
			code: fetchCode,
			defer: false,
			async: false,
		});
	}

	async refreshInjectingScripts(extendedRules: ExtendedRequestRule[]) {
		const injectScriptRules = extendedRules.filter(
			(rule: ExtendedRequestRule) => rule.action.type === RuleActionType.INJECT_SCRIPT,
		);

		for (const injectRule of injectScriptRules) {
			if (!injectRule.condition.regexFilter && injectRule.condition.filterType !== RuleFilterType.REGEX) {
				return;
			}

			if (injectRule.action.injectingScript?.mode === InjectingScriptMode.CODE) {
				return scriptExecutor.executeByUrl(injectRule.condition.regexFilter ?? '', {
					code: injectRule.action.injectingScript?.code,
					async: injectRule.action.injectingScript.order === InjectingScriptOrder.ASYNC,
					defer: injectRule.action.injectingScript.order === InjectingScriptOrder.DEFER,
				});
			}

			if (injectRule.action.injectingScript?.mode === InjectingScriptMode.URL) {
				return scriptExecutor.executeByUrl(injectRule.condition.regexFilter ?? '', {
					url: injectRule.action.injectingScript?.url,
					async: injectRule.action.injectingScript.order === InjectingScriptOrder.ASYNC,
					defer: injectRule.action.injectingScript.order === InjectingScriptOrder.DEFER,
				});
			}
		}
	}

	async refreshRules() {
		const extendedRules = await this.getExtendedRules();
		const isEnabled = await appService.getIsEnabled();

		scriptExecutor.reset();

		if (!isEnabled) {
			return;
		}

		this.refreshConfig(extendedRules);
		this.refreshFetch();
		this.refreshInjectingScripts(extendedRules);
	}
}

export const customRuleMatcher = new CustomRuleMatcher();
