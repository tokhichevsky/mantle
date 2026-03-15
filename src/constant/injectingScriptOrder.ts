import { InjectingScriptOrder } from '../models/InjectingScript';

export const INJECTING_SCRIPT_ORDER_OPTIONS = [
	{
		label: 'Порядок загрузки (async)',
		value: InjectingScriptOrder.ASYNC,
		description: 'Кто загрузится первым, тот и сработает',
	},
	{
		label: 'Порядок документа (defer)',
		value: InjectingScriptOrder.DEFER,
		description: 'Как расположены в документе. Выполняется непосредственно перед DOMContentLoaded',
	},
	{
		label: 'Синхронный',
		value: InjectingScriptOrder.DEFAULT,
		description: 'Блокирует загрузку HTML до выполнения',
	},
];
