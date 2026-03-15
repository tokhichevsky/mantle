import { Icon20ArticleBoxOutline, Icon20BracketsSlashOutline } from '@vkontakte/icons';
import { ModifyTransformType } from '../models/ModifyFetch';

export const DEFAULT_MODIFY_RESPONSE_FETCH_APPLY_JAVASCRIPT_VALUE = `function (params) {
	const {
		method,
		url,
		request,
		response,
	} = params;
	
	return response;
}`;

export const DEFAULT_MODIFY_REQUEST_FETCH_APPLY_JAVASCRIPT_VALUE = `function (params) {
	const {
		method,
		url,
		request
	} = params;
	
	return request;
}`;

export const DEFAULT_MODIFY_JSON_VALUE = `{}`;

export const MODIFY_TRANSFORM_TYPE_OPTIONS = [
	{ label: 'Изменить тело (JSON)', value: ModifyTransformType.JSON, before: <Icon20ArticleBoxOutline /> },
	{ label: 'Применить JS', value: ModifyTransformType.APPLY_JAVASCRIPT, before: <Icon20BracketsSlashOutline /> },
];
