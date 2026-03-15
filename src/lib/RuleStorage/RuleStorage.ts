import type { RequestRuleGroup } from "../../models/RequestRuleGroup";
import { BrowserStorage } from "../BrowserStorage";

class RuleStorage extends BrowserStorage<RequestRuleGroup[]> {
	constructor() {
		super({ storageName: "requestfy_rules", defaultValue: [] });
	}

	async push(...rules: RequestRuleGroup[]) {
		const existingRules = await this.get();

		existingRules.push(...rules);

		await this.set(existingRules);
	}

	async remove(...rulesIds: string[]): Promise<void> {
		const existingRules = await this.get();
		const updatedRules = existingRules.filter(
			(rule: RequestRuleGroup) => !rulesIds.includes(rule.id),
		);
		await this.set(updatedRules);
	}

	async update(
		id: string,
		updater:
			| Partial<RequestRuleGroup>
			| ((prevState: RequestRuleGroup) => RequestRuleGroup),
	): Promise<void> {
		const rules = await this.get();
		const index = rules.findIndex((rule: RequestRuleGroup) => rule.id === id);

		if (index !== -1) {
			rules[index] = {
				...rules[index],
				...(typeof updater === "function" ? updater(rules[index]) : updater),
			};
		}

		await this.set(rules);
	}
}

export const ruleStorage = new RuleStorage();
