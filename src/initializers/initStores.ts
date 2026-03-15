import { appService } from "../services/AppService";
import { ruleService } from "../services/RuleService";
import { appActions } from "../store/app";
import { rulesActions } from "../store/rules";

export const initStores = async () => {
	const isEnabled = await appService.getIsEnabled();
	appActions.setIsEnabled(isEnabled);

	const ruleLists = await ruleService.getAllRuleGroups();
	rulesActions.setRules(ruleLists);
};
