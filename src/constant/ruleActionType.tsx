import {
	Icon16Rocket,
	Icon20BracketsSlashOutline,
	Icon20CancelCircleFillRed,
	Icon20CheckCircleFillYellow,
	Icon20CheckCircleOn,
	Icon20ListPenOutline,
	Icon20ShuffleOutline,
	Icon20WriteOutline,
} from '@vkontakte/icons';
import { RuleActionType } from '../models/RequestRuleAction';
import { RuleFilterType } from '../models/RequestRuleCondition';

export const RULE_ACTION_TYPE_OPTIONS = [
	{
		label: 'Переадресация',
		value: RuleActionType.REDIRECT,
		before: <Icon20ShuffleOutline />,
		description: 'Переадресовать сетевой запрос',
		filters: [RuleFilterType.URL, RuleFilterType.REGEX],
	},
	{
		label: 'Подмена',
		value: RuleActionType.MODIFY,
		before: <Icon20WriteOutline />,
		description: 'Подменить запрос/ответ из сетевого запроса',
		filters: [RuleFilterType.REGEX],
	},
	{
		label: 'Изменение заголовков',
		value: RuleActionType.MODIFY_HEADERS,
		before: <Icon20ListPenOutline />,
		description: 'Изменить заголовки запроса/ответа из сетевого запроса',
		filters: [RuleFilterType.URL, RuleFilterType.REGEX],
	},
	{
		label: 'Внедрение скрипта',
		value: RuleActionType.INJECT_SCRIPT,
		before: <Icon20BracketsSlashOutline />,
		description: 'Встроить скрипт на страницу',
		filters: [RuleFilterType.REGEX],
	},
	{
		label: 'Блокировка',
		value: RuleActionType.BLOCK,
		before: <Icon20CancelCircleFillRed />,
		description: 'Заблокировать сетевой запрос',
		filters: [RuleFilterType.URL, RuleFilterType.REGEX],
	},
	{
		label: 'Апгрейд схемы',
		value: RuleActionType.UPGRADE_SCHEME,
		before: <Icon16Rocket width={20} height={20} />,
		description: 'Обновить схему URL сетевого запроса до https, если запрос — http или ftp',
		filters: [RuleFilterType.URL, RuleFilterType.REGEX],
	},
	{
		label: 'Не перехватывать',
		value: RuleActionType.ALLOW,
		before: <Icon20CheckCircleOn />,
		description: 'Разрешить сетевой запрос. Запрос не будет перехвачен, если есть соответствующее разрешающее правило',
		filters: [RuleFilterType.URL, RuleFilterType.REGEX],
	},
	{
		label: 'Не перехватывать в иерархии',
		value: RuleActionType.ALLOW_ALL_REQUESTS,
		before: <Icon20CheckCircleFillYellow />,
		description: 'Разрешить все запросы в иерархии фрейма, включая сам запрос фрейма',
		filters: [RuleFilterType.URL, RuleFilterType.REGEX],
	},
];
