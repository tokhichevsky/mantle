type ScriptParams = {
	code?: string;
	url?: string;
	defer: boolean;
	async: boolean;
};

type ExecuteParams = {
	tabId: number;
	frameId?: number;
	includeFrames?: boolean;
	filterUrlRegex?: string;
};

export class ScriptExecutor {
	unsubscribes: VoidFunction[] = [];

	async executeScript(params: ScriptParams & ExecuteParams) {
		const { tabId, includeFrames, code = '', url = '', defer, async, filterUrlRegex = '', frameId } = params;

		try {
			await chrome.scripting.executeScript({
				target: {
					tabId: tabId,
					...(frameId && !includeFrames ? { frameIds: [frameId] } : { allFrames: includeFrames }),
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

	createCommitedListener(params: ScriptParams & Partial<ExecuteParams>) {
		const listener = (details: chrome.webNavigation.WebNavigationTransitionCallbackDetails) => {
			if (details.url?.startsWith('http')) {
				return this.executeScript({ ...params, tabId: details.tabId, frameId: details.frameId });
			}
		};

		chrome.webNavigation.onCommitted.addListener(listener);

		this.unsubscribes.push(() => chrome.webNavigation.onCommitted.removeListener(listener));
	}

	async executeEverywhere(params: ScriptParams) {
		const tabs = await chrome.tabs.query({});

		for (const tab of tabs) {
			if (!tab.url?.startsWith('http')) continue;
			if (tab.id == null) continue;
			if (tab.id === -1) continue;

			await this.executeScript({ ...params, tabId: tab.id, includeFrames: true });
		}

		this.createCommitedListener(params);
	}

	async executeByUrl(filterUrlRegex: string, params: ScriptParams) {
		const tabs = await chrome.tabs.query({});

		for (const tab of tabs) {
			if (!tab.url?.startsWith('http')) continue;
			if (tab.id == null) continue;
			if (tab.id === -1) continue;

			await this.executeScript({ ...params, tabId: tab.id, includeFrames: true, filterUrlRegex });
		}

		this.createCommitedListener(params);
	}

	reset() {
		this.unsubscribes.forEach((unsubscribe) => unsubscribe());
		this.unsubscribes = [];
	}
}

export const scriptExecutor = new ScriptExecutor();
