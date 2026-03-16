import { Icon20BracketsSlashOutline, Icon20Chain } from '@vkontakte/icons';
import { Trans } from 'react-i18next';
import { InjectingScriptMode } from '@models/InjectingScript';

export const INJECTING_SCRIPT_MODE_OPTIONS = [
	{
		label: <Trans i18nKey="injectingScript.mode.script.label" />,
		value: InjectingScriptMode.CODE,
		description: <Trans i18nKey="injectingScript.mode.script.description" />,
		before: <Icon20BracketsSlashOutline />,
	},
	{
		label: <Trans i18nKey="injectingScript.mode.url.label" />,
		value: InjectingScriptMode.URL,
		description: <Trans i18nKey="injectingScript.mode.url.description" />,
		before: <Icon20Chain />,
	},
];
