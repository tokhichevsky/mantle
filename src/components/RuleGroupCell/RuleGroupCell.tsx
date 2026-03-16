import { Icon16Cancel, Icon16DownloadOutline, Icon16Pen } from '@vkontakte/icons';
import { ButtonGroup, Caption, classNames, Group, Title } from '@vkontakte/vkui';
import { type ChangeEvent, useCallback } from 'react';
import { SCREEN_PATH } from '@constant/screenPath';
import { router } from '@/entries/options/router';
import { useExportImportRuleGroups } from '@lib/useExportImportRuleGroups';
import { usePromiseAction } from '@lib/usePromiseAction';
import type { RequestRuleGroup } from '@models/RequestRuleGroup';
import { ruleService } from '@services/RuleService';
import { useTranslation } from 'react-i18next';
import { alertActions } from '../../store/alert';
import { snackbarActions } from '../../store/snackbar';
import { Button } from '@uikit/Button';
import { SwitchWithLabel } from '../SwitchWithLabel';
import s from './RuleGroupCell.module.css';

export type RuleListCellProps = {
	className?: string;
	data: RequestRuleGroup;
};

export const RuleGroupCell = (props: RuleListCellProps) => {
	const { className, data } = props;
	const { t } = useTranslation();

	const { exportRuleGroup } = useExportImportRuleGroups();

	const exportThisRuleGroup = useCallback(() => {
		exportRuleGroup(data.id);
	}, [data.id, exportRuleGroup]);

	const removePromiseAction = usePromiseAction(async () => {
		const answer = await alertActions.open({
			title: t('ruleGroupCell.removeAlert.title'),
			description: t('ruleGroupCell.removeAlert.description', { groupName: data.name }),
			confirmMode: 'destructive',
			confirmButtonText: t('ruleGroupCell.removeAlert.confirmBtn'),
		});

		if (answer === 'confirm') {
			await ruleService.removeRuleGroup(data.id);
			snackbarActions.openSuccess(t('ruleGroupCell.removeAlert.successMessage', { groupName: data.name }));
		}
	});

	const goToRuleList = useCallback(() => {
		router.navigate(SCREEN_PATH.RULE.replace(':id', data.id));
	}, [data.id]);

	const enabledRuleListChangeHandler = useCallback(
		(event: ChangeEvent<HTMLInputElement>) => {
			const enabled = event.target.checked;

			ruleService.updateRuleGroup(data.id, (prevRules) => ({
				...prevRules,
				enabled,
			}));
		},
		[data.id],
	);

	return (
		<Group separator="hide" className={classNames(className, s.root)}>
			<div className={s.titleContainer}>
				<Title className={s.title} level="2">
					{data.name}{' '}
					<Caption inline className={s.id}>
						#{data.id}
					</Caption>
				</Title>
				{data.description && <Caption className={s.description}>{data.description}</Caption>}
			</div>
			<ButtonGroup className={s.actions}>
				<SwitchWithLabel
					size="l"
					checked={data.enabled}
					className={s.toggler}
					onChange={enabledRuleListChangeHandler}
				/>
				<Button
					mode="outline"
					size="s"
					rounded
					after={<Icon16DownloadOutline />}
					onClick={exportThisRuleGroup}
					tooltip={t('ruleGroupCell.exportBtnTooltip')}
				/>
				<Button
					appearance="accent"
					size="s"
					rounded
					after={<Icon16Pen />}
					onClick={goToRuleList}
					tooltip={t('ruleGroupCell.editBtnTooltip')}
				/>
				<Button
					appearance="negative"
					size="s"
					rounded
					after={<Icon16Cancel />}
					loading={removePromiseAction.isFetching}
					onClick={removePromiseAction.make}
					tooltip={t('ruleGroupCell.removeBtnTooltip')}
				/>
			</ButtonGroup>
		</Group>
	);
};
