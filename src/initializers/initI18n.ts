import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslation from '../assets/locales/en.json';

export const initI18n = async () => {
	const uiLanguage = chrome.i18n.getUILanguage();
	const language = uiLanguage.split(/[^A-Za-z]/gim)[0];
	const resources = {
		en: { translation: enTranslation },
	};

	if (['fr', 'es', 'ru'].includes(language)) {
		try {
			const translation = await import(`../assets/locales/${language}.json`);

			resources[language] = { translation };
		} catch (error) {
			console.error(error);
		}
	}

	return i18n.use(initReactI18next).init({
		resources: resources,
		lng: language,
		fallbackLng: 'en',
		interpolation: {
			escapeValue: false, // React уже экранирует
		},
	});
};
