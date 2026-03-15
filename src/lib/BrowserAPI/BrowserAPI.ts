import { getBrowserType } from '../getBrowserType';

class BrowserAPI {
	public readonly contextMenus: typeof chrome.contextMenus | typeof browser.contextMenus;

	private readonly browserRuntime: typeof chrome.runtime | typeof browser.runtime;
	public readonly action: typeof chrome.action | typeof browser.action;
	public type: 'firefox' | 'chrome';

	constructor() {
		const browserType = getBrowserType();

		if (browserType === 'unknown') {
			throw new Error('unknown browser type');
		}

		this.type = browserType;

		if (browserType === 'chrome') {
			this.contextMenus = chrome.contextMenus;
			this.action = chrome.action;
			this.browserRuntime = chrome.runtime;
		} else {
			this.contextMenus = browser.contextMenus;
			this.action = browser.action;
			this.browserRuntime = browser.runtime;
		}
	}

	get runtime() {
		return {
			sendMessage: (message: unknown) => {
				if (this.type === 'firefox') {
					return browser.runtime.sendMessage(message);
				} else {
					return chrome.runtime.sendMessage(message);
				}
			},
			onMessage: this.browserRuntime.onMessage,
			openOptionsPage: this.browserRuntime.openOptionsPage.bind(this.browserRuntime),
		};
	}

	declarativeNetRequestRules = {
		getRules: async () => {
			if (this.type === 'chrome') {
				return chrome.declarativeNetRequest.getDynamicRules();
			}

			return [];
		},
		add: async (rules: chrome.declarativeNetRequest.Rule[]) => {
			if (this.type === 'chrome') {
				await chrome.declarativeNetRequest.updateDynamicRules({
					addRules: rules,
				});
			}
			// Для Firefox правила обрабатываются через RuleMatcher
		},

		remove: async (ruleIds: number[]) => {
			if (this.type === 'chrome') {
				await chrome.declarativeNetRequest.updateDynamicRules({
					removeRuleIds: ruleIds,
				});
			}
		},
	};
}

export const browserAPI = new BrowserAPI();
