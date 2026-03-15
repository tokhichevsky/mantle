import { Icon20ArrowLeftOutline, Icon20ArrowRightOutline } from '@vkontakte/icons';
import { FetchType } from '../models/FetchType';

export const FETCH_TYPE_OPTIONS = [
	{ label: 'Запрос', value: FetchType.REQUEST, before: <Icon20ArrowRightOutline /> },
	{ label: 'Ответ', value: FetchType.RESPONSE, before: <Icon20ArrowLeftOutline /> },
];
