import { Icon16Cancel, Icon16DownloadOutline, Icon16Pen } from '@vkontakte/icons';
import { ButtonGroup, Caption, classNames, Group, Title } from '@vkontakte/vkui';
import { type ChangeEvent, useCallback } from 'react';
import { SCREEN_PATH } from '../../constant/screenPath';
import { router } from '../../entries/options/router';
import { useExportImportRuleGroups } from '../../lib/useExportImportRuleGroups';
import { usePromiseAction } from '../../lib/usePromiseAction';
import type { RequestRuleGroup } from '../../models/RequestRuleGroup';
import { ruleService } from '../../services/RuleService';
import { alertActions } from '../../store/alert';
import { snackbarActions } from '../../store/snackbar';
import { Button } from '../../uikit/Button';
import { SwitchWithLabel } from '../SwitchWithLabel';
import s from './RuleGroupCell.module.css';

export type RuleListCellProps = {
	className?: string;
	data: RequestRuleGroup;
};

export const RuleGroupCell = (props: RuleListCellProps) => {
	const { className, data } = props;

	const { exportRuleGroup } = useExportImportRuleGroups();

	const exportThisRuleGroup = useCallback(() => {
		exportRuleGroup(data.id);
	}, [data.id, exportRuleGroup]);

	const removePromiseAction = usePromiseAction(async () => {
		const answer = await alertActions.open({
			title: 'Подтвердите удаление',
			description: `Удалить группу правил "${data.name}"?`,
			confirmMode: 'destructive',
			confirmButtonText: 'Удалить',
		});

		if (answer === 'confirm') {
			await ruleService.removeRuleGroup(data.id);
			snackbarActions.openSuccess(`Группа "${data.name}" успешно удалена`);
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
					tooltipOn="Выключить"
					tooltipOff="Включить"
				/>
				<Button
					mode="outline"
					size="s"
					rounded
					after={<Icon16DownloadOutline />}
					onClick={exportThisRuleGroup}
					tooltip="Экспортировать"
				/>
				<Button
					appearance="accent"
					size="s"
					rounded
					after={<Icon16Pen />}
					onClick={goToRuleList}
					tooltip="Редактировать"
				/>
				<Button
					appearance="negative"
					size="s"
					rounded
					after={<Icon16Cancel />}
					loading={removePromiseAction.isFetching}
					onClick={removePromiseAction.make}
					tooltip="Удалить"
				/>
			</ButtonGroup>
		</Group>
	);
};
