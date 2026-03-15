import { appStorage } from '../../lib/AppStorage/AppStorage';
import { browserAPI } from '../../lib/BrowserAPI/BrowserAPI';
import { RuntimeMessageActionName, RuntimeMessageGuard } from '../../models/RuntimeMessage';
import { appService } from '../../services/AppService';
import { customRuleMatcher } from '../../services/CustomRuleMatcher';
import { ruleMatcher } from '../../services/RuleMatcher';

class BackgroundScript {
	private isEnabled: boolean = false;

	constructor() {
		this.init();
	}

	async init() {
		await this.loadStatus();
		appService.onIsEnabledChange = (isEnabled) => {
			this.isEnabled = isEnabled;
			this.updateExtensionState();
		};
		this.setupContextMenus();
		this.updateExtensionState();
		this.setupMessageListeners();
	}

	async loadStatus() {
		this.isEnabled = await appService.getIsEnabled();
	}

	async setStatus(isEnabled: boolean) {
		return await appStorage.set({ isEnabled });
	}

	setupContextMenus() {
		browserAPI.contextMenus.removeAll();
		browserAPI.contextMenus.create({
			id: 'ENABLER_BTN',
			title: 'Loading...',
			contexts: ['all'],
		});
		browserAPI.contextMenus.onClicked.addListener((info) => {
			if (info.menuItemId === 'ENABLER_BTN') {
				this.isEnabled = !this.isEnabled;
				this.setStatus(this.isEnabled);
			}
		});
	}

	setupMessageListeners() {
		browserAPI.runtime.onMessage.addListener(async (message) => {
			if (!RuntimeMessageGuard.is(message)) {
				return;
			}

			switch (message.action) {
				case RuntimeMessageActionName.APP_STORE_UPDATED:
					await this.loadStatus();
					await this.updateExtensionState();
					break;
				case RuntimeMessageActionName.RULE_STORE_UPDATED:
					await ruleMatcher.refreshRules();
					await customRuleMatcher.refreshRules();
					break;
			}
		});
	}

	async updateExtensionState() {
		// Обновляем иконку
		const iconPath = this.isEnabled ? '/icons/icon-32-active.png' : '/icons/icon-32.png';

		browserAPI.action.setIcon({ path: iconPath });

		// Обновляем контекстное меню
		browserAPI.contextMenus.update('ENABLER_BTN', {
			title: this.isEnabled ? 'Выключить расширение' : 'Включить расширение',
		});

		await ruleMatcher.refreshRules();
		await customRuleMatcher.refreshRules();
	}
}

// Запускаем background script
new BackgroundScript();
