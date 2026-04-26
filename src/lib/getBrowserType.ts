export const getBrowserType = () => {
	if (typeof chrome !== 'undefined') return 'chrome';

	if (typeof browser !== 'undefined' && 'getBrowserInfo' in browser.runtime) {
		return 'firefox';
	}

	return 'unknown';
};
