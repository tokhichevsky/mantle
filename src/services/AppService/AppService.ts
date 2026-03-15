import { appStorage } from '../../lib/AppStorage/AppStorage';
import { browserAPI } from '../../lib/BrowserAPI/BrowserAPI';
import { RuntimeMessageActionName, RuntimeMessageTypeName } from '../../models/RuntimeMessage';

class AppService {
	constructor() {
		appStorage.addEventListener('update', () => {
			browserAPI.runtime.sendMessage({
				type: RuntimeMessageTypeName.MANTLE_EXTENSION,
				action: RuntimeMessageActionName.APP_STORE_UPDATED,
			});
		});
	}

	set onIsEnabledChange(listener: (isEnabled: boolean) => void) {
		appStorage.addEventListener('update', (data) => listener(data.isEnabled));
	}

	async getIsEnabled() {
		const data = await appStorage.get();

		return !!data.isEnabled;
	}

	setIsEnabled(isEnabled: boolean) {
		return appStorage.set((prevState) => ({ ...prevState, isEnabled }));
	}

	toggleIsEnabled() {
		return appStorage.set((prevState) => ({
			...prevState,
			isEnabled: !prevState.isEnabled,
		}));
	}
}

export const appService = new AppService();
