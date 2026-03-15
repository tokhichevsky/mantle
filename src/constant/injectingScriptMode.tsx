import { Icon20BracketsSlashOutline, Icon20Chain } from '@vkontakte/icons';
import { InjectingScriptMode } from '../models/InjectingScript';

export const INJECTING_SCRIPT_MODE_OPTIONS = [
	{
		label: 'Скрипт',
		value: InjectingScriptMode.CODE,
		description: 'Встроенный скрипт',
		before: <Icon20BracketsSlashOutline />,
	},
	{
		label: 'URL',
		value: InjectingScriptMode.URL,
		description: 'Ссылка на скрипт',
		before: <Icon20Chain />,
	},
];
