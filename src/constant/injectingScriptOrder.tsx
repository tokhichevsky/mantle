import { Trans } from 'react-i18next';
import { InjectingScriptOrder } from '@models/InjectingScript';

export const INJECTING_SCRIPT_ORDER_OPTIONS = [
	{
		label: <Trans i18nKey="injectingScript.order.async.label" />,
		value: InjectingScriptOrder.ASYNC,
		description: <Trans i18nKey="injectingScript.order.async.description" />,
	},
	{
		label: <Trans i18nKey="injectingScript.order.defer.label" />,
		value: InjectingScriptOrder.DEFER,
		description: <Trans i18nKey="injectingScript.order.defer.description" />,
	},
	{
		label: <Trans i18nKey="injectingScript.order.sync.label" />,
		value: InjectingScriptOrder.DEFAULT,
		description: <Trans i18nKey="injectingScript.order.sync.description" />,
	},
];
