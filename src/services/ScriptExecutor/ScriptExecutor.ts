type OnUpdatedInfo = chrome.tabs.OnUpdatedInfo;
type Tab = chrome.tabs.Tab;

type ScriptParams = {
	code?: string;
	url?: string;
	defer: boolean;
	async: boolean;
};

type ExecuteParams = {
	tabId: number;
	includeFrames?: boolean;
	filterUrlRegex?: string;
};

export class ScriptExecutor {
	unsubscribes: VoidFunction[] = [];

	async executeScript(params: ScriptParams & ExecuteParams) {
		const { tabId, includeFrames, code = '', url = '', defer, async, filterUrlRegex = '' } = params;

		try {
			await chrome.scripting.executeScript({
				target: {
					tabId: tabId,
					allFrames: includeFrames,
				},
				func: (code, url, defer, async, filterUrlRegex) => {
					const locationUrl = document.location.href;

					if (
						typeof filterUrlRegex === 'string' &&
						filterUrlRegex &&
						!new RegExp(filterUrlRegex, 'i').test(locationUrl)
					) {
						return;
					}

					const script = document.createElement('script');
					script.async = !!async;
					script.defer = !!defer;

					if (typeof code === 'string' && code) {
						script.textContent = code;
						script.type = 'text/javascript';
					}

					if (typeof url === 'string' && url) {
						script.src = url;
					}

					script.setAttribute('data-mantle-script', '');
					document.head.appendChild(script);
					script.addEventListener('load', () => {
						script.remove();
					});
				},
				args: [code, url, defer, async, filterUrlRegex],
				world: 'MAIN',
			});
		} catch (e) {
			console.error(`Tab ${tabId} error:`, e);
		}
	}

	async executeEverywhere(params: ScriptParams) {
		const tabs = await chrome.tabs.query({});

		for (const tab of tabs) {
			if (!tab.url?.startsWith('http')) continue;
			if (tab.id == null) continue;

			await this.executeScript({ ...params, tabId: tab.id, includeFrames: true });
		}

		const listener = (tabId: number, changeInfo: OnUpdatedInfo, tab: Tab) => {
			if (changeInfo.status === 'complete' && tab.url?.startsWith('http')) {
				return this.executeScript({ ...params, tabId, includeFrames: true });
			}
		};

		chrome.tabs.onUpdated.addListener(listener);

		this.unsubscribes.push(() => chrome.tabs.onUpdated.removeListener(listener));
	}

	async executeByUrl(filterUrlRegex: string, params: ScriptParams) {
		const tabs = await chrome.tabs.query({});

		for (const tab of tabs) {
			if (!tab.url?.startsWith('http')) continue;
			if (tab.id == null) continue;

			await this.executeScript({ ...params, tabId: tab.id, includeFrames: true, filterUrlRegex });
		}

		const listener = (tabId: number, changeInfo: OnUpdatedInfo, tab: Tab) => {
			if (changeInfo.status === 'complete' && tab.url?.startsWith('http')) {
				return this.executeScript({ ...params, tabId, includeFrames: true });
			}
		};

		chrome.tabs.onUpdated.addListener(listener);

		this.unsubscribes.push(() => chrome.tabs.onUpdated.removeListener(listener));
	}

	reset() {
		this.unsubscribes.forEach((unsubscribe) => unsubscribe());
		this.unsubscribes = [];
	}
}

export const scriptExecutor = new ScriptExecutor();
