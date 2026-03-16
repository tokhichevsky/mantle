import { FETCH_TYPE_OPTIONS } from '@constant/fetchType';
import { INJECTING_SCRIPT_MODE_OPTIONS } from '@constant/injectingScriptMode';
import { MODIFY_TRANSFORM_TYPE_OPTIONS } from '@constant/modifyTransform';
import { Icon16Cancel, Icon16CopyOutline } from '@vkontakte/icons';
import { classNames, Headline, Tappable } from '@vkontakte/vkui';
import { type ChangeEvent, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { RULE_ACTION_TYPE_OPTIONS } from '@constant/ruleActionType';
import { RULE_FILTER_TYPE_OPTIONS } from '@constant/ruleFilterType';
import { useRefCallback } from '@lib/useRefCallback';
import { FetchType } from '@models/FetchType';
import type { ExtendedRequestRule } from '@models/RequestRule';
import { RuleActionType } from '@models/RequestRuleAction';
import { RuleFilterType } from '@models/RequestRuleCondition';
import { Button } from '@uikit/Button';
import { HighlightedSyntaxPre } from '../../HighlightedSyntaxPre';
import { SwitchFragment } from '../../SwitchFragment';
import { SwitchWithLabel } from '../../SwitchWithLabel';
import s from './RuleFormHeader.module.css';

type RuleFormProps = {
	data: ExtendedRequestRule;
	onRemove?: (data: ExtendedRequestRule) => void;
	onEnabledChange?: (enabled: boolean) => void;
	onToggle?: () => void;
	isToggled?: boolean;
	isRemoving?: boolean;
	onDuplicate?: (data: ExtendedRequestRule) => void;
};

export const RuleFormHeader = (props: RuleFormProps) => {
	const {
		data,
		onRemove: _onRemove,
		onEnabledChange: _onEnabledChange,
		onToggle,
		isToggled,
		onDuplicate,
		isRemoving,
	} = props;
	const onRemove = useRefCallback(_onRemove);
	const onEnabledChange = useRefCallback(_onEnabledChange);
	const { t } = useTranslation();

	const selectedFilterTypeOption = useMemo(() => {
		return RULE_FILTER_TYPE_OPTIONS.find((item) => item.value === data.condition.filterType);
	}, [data.condition]);

	const selectedActionTypeOption = useMemo(() => {
		return RULE_ACTION_TYPE_OPTIONS.find((item) => item.value === data.action.type);
	}, [data.action.type]);

	const enabledChangeHandler = useCallback(
		(event: ChangeEvent<HTMLInputElement>) => {
			onEnabledChange(event.target.checked);
		},
		[onEnabledChange],
	);

	const removeHandler = useCallback(() => {
		onRemove?.(data);
	}, [data, onRemove]);

	const duplicateHandler = useCallback(() => {
		onDuplicate?.(data);
	}, [data, onDuplicate]);

	const toggleHandler = useCallback(() => {
		onToggle?.();
	}, [onToggle]);

	const tags = useMemo(() => {
		switch (data.action.type) {
			case RuleActionType.MODIFY_HEADERS: {
				const fetchType = data.action.requestHeaders ? FetchType.REQUEST : FetchType.RESPONSE;
				const fetchTypeOption = FETCH_TYPE_OPTIONS.find((item) => item.value === fetchType);

				return (
					<>
						<span className={s.tagFetchType}>{fetchTypeOption?.before}</span>
					</>
				);
			}
			case RuleActionType.INJECT_SCRIPT: {
				const mode = data.action.injectingScript?.mode;
				const modeOption = INJECTING_SCRIPT_MODE_OPTIONS.find((item) => item.value === mode);

				return (
					<>
						<span className={s.tagMode}>{modeOption?.before}</span>
					</>
				);
			}
			case RuleActionType.MODIFY: {
				const fetchType = data.action.modifyFetchInfo?.fetchType;
				const fetchTypeOption = FETCH_TYPE_OPTIONS.find((item) => item.value === fetchType);
				const transformType = data.action.modifyFetchInfo?.transformType;
				const transformTypeOption = MODIFY_TRANSFORM_TYPE_OPTIONS.find((item) => item.value === transformType);

				return (
					<>
						<span className={s.tagFetchType}>{fetchTypeOption?.before}</span>
						<span className={s.tagTransformType}>{transformTypeOption?.before}</span>
						<Headline level="2" className={s.tagStatus} data-code={data.action.modifyFetchInfo?.status}>
							{data.action.modifyFetchInfo?.status}
						</Headline>
						<Headline level="2" className={s.tagMethod}>
							{data.action.modifyFetchInfo?.method}
						</Headline>
					</>
				);
			}
		}
	}, [
		data.action.injectingScript?.mode,
		data.action.modifyFetchInfo?.fetchType,
		data.action.modifyFetchInfo?.method,
		data.action.modifyFetchInfo?.status,
		data.action.modifyFetchInfo?.transformType,
		data.action.requestHeaders,
		data.action.type,
	]);

	return (
		<div className={s.root}>
			<Tappable className={s.content} onClick={toggleHandler}>
				<SwitchFragment value={isToggled}>
					<SwitchFragment.Case value={false}>
						<div className={s.before}>{selectedActionTypeOption?.before}</div>
						<div className={s.condition}>
							<SwitchFragment value={selectedFilterTypeOption?.value}>
								<SwitchFragment.Case value={RuleFilterType.URL}>
									<div className={classNames(s.filterType, s.filterTypeURL)}>
										<Headline level="1" weight="1">
											URL
										</Headline>
									</div>
									<span>
										<Headline level="1" weight="1">
											<HighlightedSyntaxPre value={data.condition.urlFilter ?? ''} type="url-pattern" />
										</Headline>
									</span>
								</SwitchFragment.Case>
								<SwitchFragment.Case value={RuleFilterType.REGEX}>
									<div className={classNames(s.filterType, s.filterTypeRE)}>
										<Headline level="1" weight="1">
											RE
										</Headline>
									</div>
									<span>
										<Headline level="1" weight="1">
											<HighlightedSyntaxPre value={data.condition.regexFilter ?? ''} type="regex" />
										</Headline>
									</span>
								</SwitchFragment.Case>
							</SwitchFragment>
						</div>
						<div className={s.tags}>{tags}</div>
					</SwitchFragment.Case>
					<SwitchFragment.Case value={true}>
						<Headline level="1" weight="1">
							{t('ruleForm.header.title')}
						</Headline>
					</SwitchFragment.Case>
				</SwitchFragment>
			</Tappable>

			<div className={s.controls}>
				<SwitchWithLabel checked={data.enabled} onChange={enabledChangeHandler} />
				<Button
					appearance="accent"
					mode="outline"
					rounded
					after={<Icon16CopyOutline />}
					onClick={duplicateHandler}
					tooltip={t('ruleForm.header.duplicateBtnTooltip')}
				/>
				<Button
					loading={isRemoving}
					appearance="negative"
					after={<Icon16Cancel />}
					mode="primary"
					rounded
					onClick={removeHandler}
					tooltip={t('ruleForm.header.removeBtnTooltip')}
				/>
			</div>
		</div>
	);
};
