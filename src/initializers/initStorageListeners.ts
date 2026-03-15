import { RuntimeMessageActionName, RuntimeMessageGuard } from '../models/RuntimeMessage';
import { appActions } from '../store/app';
import { rulesActions } from '../store/rules';
import { appStorage } from '../lib/AppStorage/AppStorage';
import { browserAPI } from '../lib/BrowserAPI/BrowserAPI';
import { ruleStorage } from '../lib/RuleStorage';

export const initStorageListeners = async () => {
	ruleStorage.addEventListener('update', rulesActions.setRules);
	appStorage.addEventListener('update', appActions.setState);

	browserAPI.runtime.onMessage.addListener(async (message: unknown) => {
		if (!RuntimeMessageGuard.is(message)) {
			return;
		}

		switch (message.action) {
			case RuntimeMessageActionName.APP_STORE_UPDATED: {
				appActions.setState(await appStorage.get());
				break;
			}
			case RuntimeMessageActionName.RULE_STORE_UPDATED: {
				rulesActions.setRules(await ruleStorage.get());
				break;
			}
		}
	});
};
