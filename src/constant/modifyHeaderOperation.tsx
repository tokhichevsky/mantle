import { ModifyHeaderOperation } from '@models/ModifyHeaderInfo';
import { Trans } from 'react-i18next';

export const MODIFY_RESPONSE_HEADER_OPERATION_OPTIONS = [
	{
		label: <Trans i18nKey="modifyHeader.operation.append.label" />,
		value: ModifyHeaderOperation.APPEND,
		description: <Trans i18nKey="modifyHeader.operation.append.description" />,
	},
	{
		label: <Trans i18nKey="modifyHeader.operation.set.label" />,
		value: ModifyHeaderOperation.SET,
		description: <Trans i18nKey="modifyHeader.operation.set.description" />,
	},
	{
		label: <Trans i18nKey="modifyHeader.operation.remove.label" />,
		value: ModifyHeaderOperation.REMOVE,
		description: <Trans i18nKey="modifyHeader.operation.remove.description" />,
	},
];

export const MODIFY_REQUEST_HEADER_OPERATION_OPTIONS = [
	{
		label: <Trans i18nKey="modifyHeader.operation.set.label" />,
		value: ModifyHeaderOperation.SET,
		description: <Trans i18nKey="modifyHeader.operation.set.description" />,
	},
	{
		label: <Trans i18nKey="modifyHeader.operation.remove.label" />,
		value: ModifyHeaderOperation.REMOVE,
		description: <Trans i18nKey="modifyHeader.operation.remove.description" />,
	},
];
