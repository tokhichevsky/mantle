import { Icon20Chain, Icon20TextAccentMarkOutline } from '@vkontakte/icons';
import { Link } from '@vkontakte/vkui';
import { Trans } from 'react-i18next';
import { RuleFilterType } from '@models/RequestRuleCondition';

export const RULE_FILTER_TYPE_OPTIONS = [
	{
		label: <Trans i18nKey="filterType.url.label" />,
		value: RuleFilterType.URL,
		before: <Icon20Chain />,
		hint: <Trans i18nKey="filterType.url.hint" components={{ newline: <br />, list: <ul />, listItem: <li /> }} />,
	},
	{
		label: <Trans i18nKey="filterType.regex.label" />,
		value: RuleFilterType.REGEX,
		before: <Icon20TextAccentMarkOutline />,
		hint: (
			<Trans
				i18nKey="filterType.regex.hint"
				components={{
					url: (
						<Link
							href="https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Regular_expressions"
							target="_blank"
						/>
					),
				}}
			/>
		),
	},
];
