import { Icon20GearOutline } from '@vkontakte/icons';
import { ButtonGroup, Group, Title } from '@vkontakte/vkui';
import { type ChangeEvent, useCallback } from 'react';
import { Logo } from '../../components/Logo';
import { SimpleRuleGroupCell } from '../../components/SimpleRuleGroupCell';
import { SwitchWithLabel } from '../../components/SwitchWithLabel';
import { browserAPI } from '../../lib/BrowserAPI/BrowserAPI';
import { appService } from '../../services/AppService';
import { appSelectors, useAppStore } from '../../store/app';
import { rulesSelectors, useRulesStore } from '../../store/rules';
import { Button } from '../../uikit/Button';
import s from './Popup.module.css';

export const Popup = () => {
	const ruleLists = useRulesStore(rulesSelectors.getAllRuleGroups);
	const isEnabled = useAppStore(appSelectors.getIsEnabled);

	const enabledChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		appService.setIsEnabled(event.target.checked);
	}, []);

	return (
		<div className={s.root}>
			<Group className={s.header}>
				<Logo mode={isEnabled ? 'accent' : 'primary'} className={s.headerLogo} width={24} height={24} />
				<Title level="2">Mantle</Title>
				<ButtonGroup className={s.headerActions}>
					<SwitchWithLabel checked={isEnabled} onChange={enabledChangeHandler} />
					<Button rounded after={<Icon20GearOutline />} onClick={() => browserAPI.runtime.openOptionsPage()} />
				</ButtonGroup>
			</Group>
			<div className={s.rules}>
				{ruleLists.map((item) => (
					<Group key={item.id} separator="hide">
						<SimpleRuleGroupCell data={item} />
					</Group>
				))}
			</div>
		</div>
	);
};
