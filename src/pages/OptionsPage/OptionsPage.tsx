import {
	Icon20AddCircleOutline,
	Icon20DownloadOutline,
	Icon20UploadOutline,
	Icon56BlockOutline,
} from '@vkontakte/icons';
import { ButtonGroup, Placeholder } from '@vkontakte/vkui';
import { type ChangeEvent, useCallback } from 'react';
import { Layout } from '@components/Layout';
import { RuleGroupCell } from '@components/RuleGroupCell';
import { SwitchWithLabel } from '@components/SwitchWithLabel';
import { SCREEN_PATH } from '@constant/screenPath';
import { router } from '@/entries/options/router';
import { useExportImportRuleGroups } from '@lib/useExportImportRuleGroups';
import { appService } from '@services/AppService';
import { ruleService } from '@services/RuleService';
import { useTranslation } from 'react-i18next';
import { appSelectors, useAppStore } from '../../store/app';
import { rulesSelectors, useRulesStore } from '../../store/rules';
import { Button } from '@uikit/Button';
import s from './OptionsPage.module.css';

export const OptionsPage = () => {
	const rules = useRulesStore(rulesSelectors.getAllRuleGroups);
	const isEnabled = useAppStore(appSelectors.getIsEnabled);
	const { exportAllRuleGroups, importRuleGroups } = useExportImportRuleGroups();
	const { t } = useTranslation();

	const goToCreateRules = useCallback(async () => {
		const ruleList = await ruleService.createNewRuleGroup();

		return router.navigate(SCREEN_PATH.RULE.replace(':id', ruleList.id));
	}, []);

	const toggleAppEnabled = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		appService.setIsEnabled(event.target.checked);
	}, []);

	return (
		<Layout
			title={t('optionsPage.title')}
			afterActions={
				<SwitchWithLabel
					labelOn={t('optionsPage.enableSwitch.on')}
					labelOff={t('optionsPage.enableSwitch.off')}
					checked={isEnabled}
					onChange={toggleAppEnabled}
				/>
			}
			contentActions={
				<ButtonGroup>
					<Button mode="outline" rounded size="m" before={<Icon20UploadOutline />} onClick={importRuleGroups}>
						{t('optionsPage.importBtn')}
					</Button>
					<Button mode="outline" rounded size="m" before={<Icon20DownloadOutline />} onClick={exportAllRuleGroups}>
						{t('optionsPage.exportBtn')}
					</Button>
					<Button rounded size="m" before={<Icon20AddCircleOutline />} onClick={goToCreateRules}>
						{t('optionsPage.createBtn')}
					</Button>
				</ButtonGroup>
			}
		>
			{rules.length === 0 && (
				<Placeholder className={s.notFound} icon={<Icon56BlockOutline />}>
					{t('optionsPage.notFound')}
				</Placeholder>
			)}
			<div className={s.groups}>
				{rules.map((ruleList) => (
					<RuleGroupCell key={ruleList.id} data={ruleList} />
				))}
			</div>
		</Layout>
	);
};
