import { Icon20ArrowLeftOutline, Icon20ArrowRightOutline } from '@vkontakte/icons';
import { Trans } from 'react-i18next';
import { FetchType } from '@models/FetchType';

export const FETCH_TYPE_OPTIONS = [
	{ label: <Trans i18nKey="fetchType.request" />, value: FetchType.REQUEST, before: <Icon20ArrowRightOutline /> },
	{ label: <Trans i18nKey="fetchType.response" />, value: FetchType.RESPONSE, before: <Icon20ArrowLeftOutline /> },
];
