import { Icon20Chain, Icon20TextAccentMarkOutline } from '@vkontakte/icons';
import { Link } from '@vkontakte/vkui';
import { RuleFilterType } from '../models/RequestRuleCondition';

export const RULE_FILTER_TYPE_OPTIONS = [
	{
		label: 'URL',
		value: RuleFilterType.URL,
		before: <Icon20Chain />,
		hint: (
			<>
				Поддерживаемые конструкции:
				<br />
				<ul>
					<li>'*': Подстановочный знак: соответствует любому количеству символов.</li>
					<li>
						'|': Левый/правый якорь: при использовании в любом из концов шаблона указывает начало/конец URL
						соответственно.
					</li>
					<li>
						'||': Якорь доменного имени: при использовании в начале шаблона указывает начало (под)домена URL-адреса.
					</li>
					<li>
						'^': Символ-разделитель: соответствует всему, кроме буквы, цифры или одного из следующих символов: _ - . %.
						Также может соответствовать концу URL-адреса.
					</li>
				</ul>
			</>
		),
	},
	{
		label: 'Регулярное выражение',
		value: RuleFilterType.REGEX,
		before: <Icon20TextAccentMarkOutline />,
		hint: (
			<>
				Подробнее:{' '}
				<Link href="https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Regular_expressions">
					Regular expressions - JavaScript | MDN - Mozilla
				</Link>
			</>
		),
	},
];
