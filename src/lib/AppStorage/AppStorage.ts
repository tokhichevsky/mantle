import { BrowserStorage } from '../BrowserStorage';

class AppStorage extends BrowserStorage<{ isEnabled: boolean }> {
	constructor() {
		super({
			storageName: 'mantle_app',
			defaultValue: { isEnabled: false },
		});
	}
}

export const appStorage = new AppStorage();
