import { browserAPI } from '../../lib/BrowserAPI/BrowserAPI';
import { RequestRuleConverter } from '../../models/RequestRule';
import { RequestRuleUtil } from '../../models/RequestRule/util';
import { appService } from '../AppService';
import { ruleService } from '../RuleService';

export class RuleMatcher {
	async refreshRules() {
		// Для Chrome обновляем declarative rules
		if (browserAPI.type === 'chrome') {
			await this.updateChromeRules();
		}
	}

	async updateChromeRules() {
		const enabledRules = await ruleService.getEnabledRules();
		const browserRules = RequestRuleUtil.getBrowser(enabledRules);
		const declarativeRules = browserRules.map(RequestRuleConverter.toDeclarativeNetRequestRule);

		const isEnabled = await appService.getIsEnabled();

		// Удаляем старые правила
		const existingRules = await browserAPI.declarativeNetRequestRules.getRules();
		const existingIds = existingRules.map((rule) => rule.id);

		if (existingIds.length > 0) {
			await browserAPI.declarativeNetRequestRules.remove(existingIds);
		}

		// Добавляем новые
		if (declarativeRules.length > 0 && isEnabled) {
			await browserAPI.declarativeNetRequestRules.add(declarativeRules);
		}
	}

	// // Для Firefox - сопоставление в реальном времени
	// match(request) {
	// 	if (Browser.isChrome) {
	// 		// В Chrome сопоставление делается автоматически через declarativeNetRequest
	// 		return null;
	// 	}
	//
	// 	// Для Firefox - ручное сопоставление
	// 	for (const rule of this.rules) {
	// 		if (!rule.enabled) continue;
	//
	// 		if (this.matchesPattern(request.url, rule.urlPattern)) {
	// 			return rule.redirectUrl;
	// 		}
	// 	}
	//
	// 	return null;
	// }
	//
	// matchesPattern(url, pattern) {
	// 	try {
	// 		const regexPattern = pattern.replace(/\*/g, ".*").replace(/\?/g, ".");
	//
	// 		const regex = new RegExp(`^${regexPattern}$`);
	// 		return regex.test(url);
	// 	} catch (error) {
	// 		return url.includes(pattern);
	// 	}
	// }
}

export const ruleMatcher = new RuleMatcher();
