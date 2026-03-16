import { Card, classNames, FormItem, Group, Input, Separator, Spacing } from '@vkontakte/vkui';
import { type ChangeEvent, type ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { FIELD_ERROR } from '@constant/fieldError';
import { DEFAULT_MODIFY_JSON_VALUE } from '@constant/modifyTransform';
import { RULE_ACTION_TYPE_OPTIONS } from '@constant/ruleActionType';
import { RULE_FILTER_TYPE_OPTIONS } from '@constant/ruleFilterType';
import { usePromiseAction } from '@lib/usePromiseAction';
import { useRefCallback } from '@lib/useRefCallback';
import { FetchType } from '@models/FetchType';
import { type InjectingScript, InjectingScriptMode, InjectingScriptOrder } from '@models/InjectingScript';
import { type ModifyFetchInfo, ModifyTargetType, ModifyTransformType } from '@models/ModifyFetch';
import type { ExtendedRequestRule } from '@models/RequestRule';
import { RuleActionType } from '@models/RequestRuleAction';
import { RuleFilterType } from '@models/RequestRuleCondition';
import { Trans, useTranslation } from 'react-i18next';
import { alertActions } from '../../store/alert';
import { snackbarActions } from '../../store/snackbar';
import { Select } from '@uikit/Select';
import { HeadersForm, type HeadersFormValue } from '../HeadersForm';
import { HighlightedInput } from '../HighlightedInput';
import { InjectScriptForm } from '../InjectScriptForm';
import { ModifyFetchForm } from '../ModifyFetchForm';
import { DEFAULT_REGEXP_FILTER, DEFAULT_URL_FILTER } from './constant';
import s from './RuleForm.module.css';
import { RuleFormHeader } from './RuleFormHeader';

type RuleFormProps = {
	defaultIsOpen?: boolean;
	data: ExtendedRequestRule;
	onChange?: (data: ExtendedRequestRule) => void;
	onRemove?: (data: ExtendedRequestRule) => void;
	onDuplicate?: (data: ExtendedRequestRule) => void;
	onValidityChange?: (isValid: boolean) => void;
};

export const RuleForm = (props: RuleFormProps) => {
	const {
		data: externalValue,
		onRemove,
		onChange: _onChange,
		onValidityChange: _onValidityChange,
		onDuplicate,
		defaultIsOpen,
	} = props;
	const [value, setValue] = useState<ExtendedRequestRule>(externalValue);
	const [isOpened, setIsOpened] = useState(!!defaultIsOpen);
	const onChange = useRefCallback(_onChange);
	const onValidityChange = useRefCallback(_onValidityChange);
	const { t } = useTranslation();

	const selectedFilterTypeOption = useMemo(() => {
		return RULE_FILTER_TYPE_OPTIONS.find((item) => item.value === value.condition.filterType);
	}, [value.condition]);

	const selectedActionTypeOption = useMemo(() => {
		return RULE_ACTION_TYPE_OPTIONS.find((item) => item.value === value.action.type);
	}, [value.action.type]);

	const headerFormData = useMemo((): HeadersFormValue | undefined => {
		if (value.action.requestHeaders) {
			return {
				fetchType: FetchType.REQUEST,
				headers: value.action.requestHeaders,
			};
		}

		if (value.action.responseHeaders) {
			return {
				fetchType: FetchType.RESPONSE,
				headers: value.action.responseHeaders,
			};
		}
	}, [value.action.requestHeaders, value.action.responseHeaders]);

	const enabledChangeHandler = useCallback((value: boolean) => {
		setValue((prevState) => ({
			...prevState,
			enabled: value,
		}));
	}, []);

	const filterTypeSelectHandler = useCallback((_: ChangeEvent<HTMLSelectElement>, newValue: unknown) => {
		if (newValue === RuleFilterType.URL) {
			setValue((prevState) => ({
				...prevState,
				condition: {
					...prevState.condition,
					filterType: newValue,
					urlFilter: DEFAULT_URL_FILTER,
				},
			}));
		}

		if (newValue === RuleFilterType.REGEX) {
			setValue((prevState) => ({
				...prevState,
				condition: {
					...prevState.condition,
					filterType: newValue,
					regexFilter: DEFAULT_REGEXP_FILTER,
				},
			}));
		}
	}, []);

	const urlFilterChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		setValue((prevState) => ({
			...prevState,
			condition: {
				...prevState.condition,
				urlFilter: event.target.value,
			},
		}));
	}, []);

	const regexFilterChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		setValue((prevState) => ({
			...prevState,
			condition: {
				...prevState.condition,
				regexFilter: event.target.value,
			},
		}));
	}, []);

	const actionTypeSelectHandler = useCallback(
		(_: ChangeEvent<HTMLSelectElement>, newValue: unknown) => {
			const setAvailableFilterType = () => {
				const option = RULE_ACTION_TYPE_OPTIONS.find((option) => option.value === newValue);
				const isAvailableFilterType = option?.filters.includes(selectedFilterTypeOption?.value);

				const firstAvailableFilterType = option?.filters[0];

				if (!isAvailableFilterType && firstAvailableFilterType) {
					setValue((prevState) => ({
						...prevState,
						condition: {
							...prevState.condition,
							filterType: firstAvailableFilterType,
							regexFilter: DEFAULT_REGEXP_FILTER,
							urlFilter: DEFAULT_URL_FILTER,
						},
					}));
				}
			};

			if (newValue === RuleActionType.REDIRECT && selectedFilterTypeOption?.value === RuleFilterType.URL) {
				setValue((prevState) => ({
					...prevState,
					action: {
						type: newValue,
						redirect: {
							url: '',
						},
					},
				}));

				setAvailableFilterType();
				return;
			}

			if (newValue === RuleActionType.REDIRECT && selectedFilterTypeOption?.value === RuleFilterType.REGEX) {
				setValue((prevState) => ({
					...prevState,
					action: {
						type: newValue,
						redirect: {
							regexSubstitution: '',
						},
					},
				}));

				setAvailableFilterType();
				return;
			}

			if (newValue === RuleActionType.MODIFY) {
				setValue((prevState) => ({
					...prevState,
					action: {
						type: newValue,
						modifyFetchInfo: {
							transformType: ModifyTransformType.JSON,
							fetchType: FetchType.RESPONSE,
							targetType: ModifyTargetType.FETCH,
							status: 200,
							value: DEFAULT_MODIFY_JSON_VALUE,
							method: 'post',
						},
					},
				}));

				setAvailableFilterType();
				return;
			}

			if (newValue === RuleActionType.MODIFY_HEADERS) {
				setValue((prevState) => ({
					...prevState,
					action: {
						type: newValue,
						requestHeaders: [],
					},
				}));

				setAvailableFilterType();
				return;
			}

			if (newValue === RuleActionType.INJECT_SCRIPT) {
				setValue((prevState) => ({
					...prevState,
					action: {
						type: newValue,
						injectingScript: {
							code: '',
							order: InjectingScriptOrder.ASYNC,
							mode: InjectingScriptMode.CODE,
						},
					},
				}));

				setAvailableFilterType();
				return;
			}

			setValue((prevState) => ({
				...prevState,
				action: {
					type: newValue as RuleActionType,
				},
			}));

			setAvailableFilterType();
		},
		[selectedFilterTypeOption?.value],
	);

	const redirectUrlChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		setValue((prevState) => ({
			...prevState,
			action: {
				type: prevState.action.type,
				redirect: {
					url: event.target.value,
				},
			},
		}));
	}, []);

	const regexSubstitutionChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		setValue((prevState) => ({
			...prevState,
			action: {
				type: prevState.action.type,
				redirect: {
					regexSubstitution: event.target.value,
				},
			},
		}));
	}, []);

	const headersChangeHandler = useCallback((value: HeadersFormValue) => {
		setValue((prevState) => ({
			...prevState,
			action: {
				type: prevState.action.type,
				[value.fetchType === FetchType.REQUEST ? 'requestHeaders' : 'responseHeaders']: value.headers,
			},
		}));
	}, []);

	const modifyChangeHandler = useCallback((value: ModifyFetchInfo) => {
		setValue((prevState) => ({
			...prevState,
			action: {
				...prevState.action,
				modifyFetchInfo: value,
			},
		}));
	}, []);

	const injectingScriptChangeHandler = useCallback((value: InjectingScript) => {
		setValue((prevState) => ({
			...prevState,
			action: {
				...prevState.action,
				injectingScript: value,
			},
		}));
	}, []);

	const removePromiseAction = usePromiseAction(async () => {
		const answer = await alertActions.open({
			title: t('ruleForm.removeAlert.title'),
			description: t('ruleForm.removeAlert.description'),
			confirmMode: 'destructive',
			confirmButtonText: t('ruleForm.removeAlert.confirmBtn'),
		});

		if (answer === 'confirm') {
			onRemove?.(value);
			snackbarActions.openSuccess(t('ruleForm.removeAlert.successMessage'));
		}
	});

	const toggleIsOpenedHandler = useCallback(() => {
		setIsOpened((prevState) => !prevState);
	}, []);

	const [_headersError, setHeadersError] = useState<ReactNode | undefined>();
	const headersError = selectedActionTypeOption?.value === RuleActionType.MODIFY_HEADERS ? _headersError : undefined;

	const [_modifyError, setModifyError] = useState<ReactNode | undefined>();
	const modifyError = selectedActionTypeOption?.value === RuleActionType.MODIFY ? _modifyError : undefined;

	const [_injectingScriptError, setInjectingScriptError] = useState<ReactNode | undefined>();
	const injectingScriptError =
		selectedActionTypeOption?.value === RuleActionType.INJECT_SCRIPT ? _injectingScriptError : undefined;

	const filterTypeError = useMemo(() => {
		if (!selectedFilterTypeOption) {
			return FIELD_ERROR.REQUIRED;
		}
	}, [selectedFilterTypeOption]);

	const actionTypeError = useMemo(() => {
		if (!selectedActionTypeOption) {
			return FIELD_ERROR.REQUIRED;
		}
	}, [selectedActionTypeOption]);

	const urlFilterError = useMemo(() => {
		if (selectedFilterTypeOption?.value === RuleFilterType.URL && !value.condition.urlFilter) {
			return FIELD_ERROR.REQUIRED;
		}
	}, [selectedFilterTypeOption?.value, value.condition.urlFilter]);

	const regexFilterError = useMemo(() => {
		if (selectedFilterTypeOption?.value === RuleFilterType.REGEX && !value.condition.regexFilter) {
			return FIELD_ERROR.REQUIRED;
		}
	}, [selectedFilterTypeOption?.value, value.condition.regexFilter]);

	const redirectUrlError = useMemo(() => {
		if (
			selectedActionTypeOption?.value === RuleActionType.REDIRECT &&
			selectedFilterTypeOption?.value === RuleFilterType.URL &&
			!value.action.redirect?.url
		) {
			return FIELD_ERROR.REQUIRED;
		}
	}, [selectedActionTypeOption?.value, selectedFilterTypeOption?.value, value.action.redirect?.url]);

	const regexSubstitutionError = useMemo(() => {
		if (
			selectedActionTypeOption?.value === RuleActionType.REDIRECT &&
			selectedFilterTypeOption?.value === RuleFilterType.REGEX &&
			!value.action.redirect?.regexSubstitution
		) {
			return FIELD_ERROR.REQUIRED;
		}
	}, [selectedActionTypeOption?.value, selectedFilterTypeOption?.value, value.action.redirect?.regexSubstitution]);

	const ruleFilterTypeOptions = useMemo(() => {
		return RULE_FILTER_TYPE_OPTIONS.map((option) => {
			if (selectedActionTypeOption?.filters.includes(option.value)) {
				return option;
			}

			return {
				...option,
				disabled: true,
			};
		});
	}, [selectedActionTypeOption?.filters]);

	const isValid =
		!filterTypeError &&
		!actionTypeError &&
		!urlFilterError &&
		!regexFilterError &&
		!redirectUrlError &&
		!regexSubstitutionError &&
		!headersError &&
		!modifyError &&
		!injectingScriptError;

	useEffect(() => {
		onChange?.(value);
	}, [onChange, value]);

	useEffect(() => {
		onValidityChange?.(isValid);
	}, [isValid, onValidityChange]);

	return (
		<Group className={classNames(s.root, { [s.rootInvalid]: !isValid })} separator="hide">
			<RuleFormHeader
				data={value}
				onToggle={toggleIsOpenedHandler}
				onRemove={removePromiseAction.make}
				isRemoving={removePromiseAction.isFetching}
				onEnabledChange={enabledChangeHandler}
				isToggled={isOpened}
				onDuplicate={onDuplicate}
			/>
			{isOpened && (
				<div>
					<FormItem
						top={t('ruleForm.actionType.label')}
						status={actionTypeError ? 'error' : 'default'}
						bottom={actionTypeError}
					>
						<Select options={RULE_ACTION_TYPE_OPTIONS} value={value.action.type} onChange={actionTypeSelectHandler} />
						{!!selectedActionTypeOption?.description && (
							<Card className={s.fieldHint}>{selectedActionTypeOption.description}</Card>
						)}
					</FormItem>
					<FormItem
						top={t('ruleForm.filterType.label')}
						status={filterTypeError ? 'error' : 'default'}
						bottom={filterTypeError}
					>
						<Select
							options={ruleFilterTypeOptions}
							value={selectedFilterTypeOption?.value}
							onChange={filterTypeSelectHandler}
						/>
						{!!selectedFilterTypeOption?.hint && <Card className={s.fieldHint}>{selectedFilterTypeOption.hint}</Card>}
					</FormItem>
					{selectedFilterTypeOption?.value === RuleFilterType.URL && (
						<FormItem
							top={t('ruleForm.url.label')}
							status={urlFilterError ? 'error' : 'default'}
							bottom={urlFilterError}
						>
							<HighlightedInput
								type="url-pattern"
								value={value.condition.urlFilter}
								onChange={urlFilterChangeHandler}
							/>
						</FormItem>
					)}
					{selectedFilterTypeOption?.value === RuleFilterType.REGEX && (
						<FormItem
							top={t('ruleForm.regex.label')}
							status={regexFilterError ? 'error' : 'default'}
							bottom={regexFilterError}
						>
							<HighlightedInput type="regex" value={value.condition.regexFilter} onChange={regexFilterChangeHandler} />
						</FormItem>
					)}
					<Spacing>
						<Separator />
					</Spacing>
					{selectedActionTypeOption?.value === RuleActionType.REDIRECT &&
						selectedFilterTypeOption?.value === RuleFilterType.URL && (
							<FormItem
								top={t('ruleForm.redirectUrl.label')}
								status={redirectUrlError ? 'error' : 'default'}
								bottom={redirectUrlError}
							>
								<Input value={value.action.redirect?.url} onChange={redirectUrlChangeHandler} />
							</FormItem>
						)}
					{selectedActionTypeOption?.value === RuleActionType.REDIRECT &&
						selectedFilterTypeOption?.value === RuleFilterType.REGEX && (
							<FormItem
								top={t('ruleForm.regexSubstitution.label')}
								status={regexSubstitutionError ? 'error' : 'default'}
								bottom={regexSubstitutionError}
							>
								<HighlightedInput
									type="regex-substitution"
									value={value.action.redirect?.regexSubstitution}
									onChange={regexSubstitutionChangeHandler}
								/>
								<Card className={s.fieldHint}>
									<Trans i18nKey="ruleForm.regexSubstitution.hint" components={{ newline: <br /> }} />
								</Card>
							</FormItem>
						)}
					{selectedActionTypeOption?.value === RuleActionType.MODIFY_HEADERS && !!headerFormData && (
						<HeadersForm data={headerFormData} onChange={headersChangeHandler} onError={setHeadersError} />
					)}
					{selectedActionTypeOption?.value === RuleActionType.MODIFY && !!value.action.modifyFetchInfo && (
						<ModifyFetchForm
							value={value.action.modifyFetchInfo}
							onChange={modifyChangeHandler}
							onError={setModifyError}
						/>
					)}
					{selectedActionTypeOption?.value === RuleActionType.INJECT_SCRIPT && !!value.action.injectingScript && (
						<InjectScriptForm
							value={value.action.injectingScript}
							onChange={injectingScriptChangeHandler}
							onError={setInjectingScriptError}
						/>
					)}
				</div>
			)}
		</Group>
	);
};
