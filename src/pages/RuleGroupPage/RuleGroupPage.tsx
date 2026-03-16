import { Icon20AddCircleOutline } from '@vkontakte/icons';
import { ButtonGroup } from '@vkontakte/vkui';
import { type ChangeEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router';
import { Layout } from '@components/Layout';
import { RuleForm } from '@components/RuleForm';
import { DEFAULT_URL_FILTER } from '@components/RuleForm/constant';
import { RuleGroupInfoForm } from '@components/RuleGroupInfoForm';
import { SwitchWithLabel } from '@components/SwitchWithLabel';
import { usePromiseAction } from '@lib/usePromiseAction';
import type { ExtendedRequestRule } from '@models/RequestRule';
import { RuleActionType } from '@models/RequestRuleAction';
import { RuleFilterType } from '@models/RequestRuleCondition';
import type { RequestRuleGroup } from '@models/RequestRuleGroup';
import { ruleService } from '@services/RuleService';
import { useRulesStore } from '@store/rules';
import { getRuleGroupByID } from '@store/rules/selectors';
import { snackbarActions } from '../../store/snackbar';
import { Button } from '@uikit/Button';
import s from './RuleGroupPage.module.css';

const getDefaultRule = (): ExtendedRequestRule => ({
	action: {
		type: RuleActionType.REDIRECT,
		redirect: {
			url: 'http://localhost:8000',
		},
	},
	condition: {
		filterType: RuleFilterType.URL,
		urlFilter: DEFAULT_URL_FILTER,
	},
	id: Date.now(),
	enabled: false,
});

export const RuleGroupPage = () => {
	const { id } = useParams();

	if (!id) {
		throw new Error('id is required');
	}

	const ruleList = useRulesStore(getRuleGroupByID(id));

	if (!ruleList) {
		throw new Error('rule is required');
	}

	const [value, setValue] = useState(ruleList);
	const [ruleValidityMap, setRuleValidityMap] = useState<Record<number, boolean>>({});
	const [isRuleGroupInfoValid, setRuleGroupInfoValid] = useState(true);
	const rootRef = useRef<HTMLDivElement>(null);
	const ruleListDescriptionChangeHandler = useCallback((data: Partial<RequestRuleGroup>) => {
		setValue((prevState) => ({ ...prevState, ...data }));
	}, []);
	const [newRuleIds, setNewRuleIds] = useState<number[]>([]);
	const { t } = useTranslation();

	const isRulesValid = useMemo(() => {
		return Object.values(ruleValidityMap).every(Boolean);
	}, [ruleValidityMap]);

	const isValid = isRuleGroupInfoValid && isRulesValid;

	const ruleValidityChange = useCallback((id: number, isValid: boolean) => {
		setRuleValidityMap((prevState) => ({ ...prevState, [id]: isValid }));
	}, []);

	const ruleChangeHandler = useCallback((rule: ExtendedRequestRule) => {
		setValue((prevState) => {
			const newRules: ExtendedRequestRule[] = [];

			for (const item of prevState.rules) {
				if (item.id !== rule.id) {
					newRules.push(item);
				} else {
					newRules.push(rule);
				}
			}

			return { ...prevState, rules: newRules };
		});
	}, []);

	const addNewRule = useCallback((rule: ExtendedRequestRule) => {
		setValue((prevState) => {
			return { ...prevState, rules: [...prevState.rules, rule] };
		});

		setNewRuleIds((prevState) => [...prevState, rule.id]);

		setTimeout(() => {
			if (rootRef.current) {
				window.scrollTo({
					left: 0,
					top: rootRef.current.scrollHeight,
					behavior: 'smooth',
				});
			}
		}, 100);
	}, []);

	const ruleDuplicateHandler = useCallback(
		(rule: ExtendedRequestRule) => {
			addNewRule({ ...rule, id: Date.now(), enabled: false });
		},
		[addNewRule],
	);

	const ruleRemoveHandler = useCallback((rule: ExtendedRequestRule) => {
		setValue((prevState) => {
			const newRules: ExtendedRequestRule[] = [];

			for (const item of prevState.rules) {
				if (item.id !== rule.id) {
					newRules.push(item);
				}
			}

			return { ...prevState, rules: newRules };
		});
		setRuleValidityMap((prevState) => {
			const newState = {
				...prevState,
			};

			delete newState[rule.id];

			return newState;
		});
	}, []);

	const savePromiseAction = usePromiseAction(async () => {
		if (!isValid) {
			return;
		}

		await ruleService.updateRuleGroup(value.id, value);
		snackbarActions.openSuccess(t('ruleGroupPage.saveAlert.successMessage'));
	});

	const ruleAddHandler = useCallback(() => {
		addNewRule(getDefaultRule());
	}, [addNewRule]);

	const ruleGroupEnableHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		setValue((prevState) => ({
			...prevState,
			enabled: event.target.checked,
		}));
	}, []);

	useEffect(() => {
		const listener = (event: KeyboardEvent) => {
			if (event.keyCode === 83 && (navigator.platform.match('Mac') ? event.metaKey : event.ctrlKey)) {
				event.preventDefault();

				savePromiseAction.make();
			}
		};

		document.addEventListener('keydown', listener, false);

		return () => {
			document.removeEventListener('keydown', listener, false);
		};
	}, [savePromiseAction]);

	return (
		<Layout
			ref={rootRef}
			title={value.name}
			afterActions={
				<ButtonGroup>
					<Button size="m" rounded onClick={ruleAddHandler} before={<Icon20AddCircleOutline />}>
						{t('ruleGroupPage.addBtn')}
					</Button>
					<Button
						size="m"
						rounded
						onClick={savePromiseAction.make}
						loading={savePromiseAction.isFetching}
						disabled={!isValid}
					>
						{t('ruleGroupPage.saveBtn')}
					</Button>
					<SwitchWithLabel
						labelOn={t('ruleGroupPage.enableSwitch.on')}
						labelOff={t('ruleGroupPage.enableSwitch.off')}
						checked={value.enabled}
						onChange={ruleGroupEnableHandler}
					/>
				</ButtonGroup>
			}
		>
			<div className={s.root}>
				<RuleGroupInfoForm
					data={value}
					onChange={ruleListDescriptionChangeHandler}
					onValidityChange={setRuleGroupInfoValid}
				/>
				{value.rules.map((rule) => (
					<RuleForm
						key={rule.id}
						data={rule}
						defaultIsOpen={newRuleIds.includes(rule.id)}
						onChange={ruleChangeHandler}
						onRemove={ruleRemoveHandler}
						onDuplicate={ruleDuplicateHandler}
						onValidityChange={(isValid) => ruleValidityChange(rule.id, isValid)}
					/>
				))}
			</div>
		</Layout>
	);
};
