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
import { Trans } from 'react-i18next';
import { RuleActionType } from '@models/RequestRuleAction';
import { RuleFilterType } from '@models/RequestRuleCondition';

export const RULE_ACTION_TYPE_OPTIONS = [
	{
		label: <Trans i18nKey="actionType.redirect.label" />,
		value: RuleActionType.REDIRECT,
		before: <Icon20ShuffleOutline />,
		description: <Trans i18nKey="actionType.redirect.description" />,
		filters: [RuleFilterType.URL, RuleFilterType.REGEX],
	},
	{
		label: <Trans i18nKey="actionType.modify.label" />,
		value: RuleActionType.MODIFY,
		before: <Icon20WriteOutline />,
		description: <Trans i18nKey="actionType.modify.description" />,
		filters: [RuleFilterType.REGEX],
	},
	{
		label: <Trans i18nKey="actionType.modifyHeaders.label" />,
		value: RuleActionType.MODIFY_HEADERS,
		before: <Icon20ListPenOutline />,
		description: <Trans i18nKey="actionType.modifyHeaders.description" />,
		filters: [RuleFilterType.URL, RuleFilterType.REGEX],
	},
	{
		label: <Trans i18nKey="actionType.injectScript.label" />,
		value: RuleActionType.INJECT_SCRIPT,
		before: <Icon20BracketsSlashOutline />,
		description: <Trans i18nKey="actionType.injectScript.description" />,
		filters: [RuleFilterType.REGEX],
	},
	{
		label: <Trans i18nKey="actionType.block.label" />,
		value: RuleActionType.BLOCK,
		before: <Icon20CancelCircleFillRed />,
		description: <Trans i18nKey="actionType.block.description" />,
		filters: [RuleFilterType.URL, RuleFilterType.REGEX],
	},
	{
		label: <Trans i18nKey="actionType.upgradeScheme.label" />,
		value: RuleActionType.UPGRADE_SCHEME,
		before: <Icon16Rocket width={20} height={20} />,
		description: <Trans i18nKey="actionType.upgradeScheme.description" />,
		filters: [RuleFilterType.URL, RuleFilterType.REGEX],
	},
	{
		label: <Trans i18nKey="actionType.allow.label" />,
		value: RuleActionType.ALLOW,
		before: <Icon20CheckCircleOn />,
		description: <Trans i18nKey="actionType.allow.description" />,
		filters: [RuleFilterType.URL, RuleFilterType.REGEX],
	},
	{
		label: <Trans i18nKey="actionType.allowAllRequests.label" />,
		value: RuleActionType.ALLOW_ALL_REQUESTS,
		before: <Icon20CheckCircleFillYellow />,
		description: <Trans i18nKey="actionType.allowAllRequests.description" />,
		filters: [RuleFilterType.URL, RuleFilterType.REGEX],
	},
];
