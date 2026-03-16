import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { RequestRuleGroupGuard } from '@models/RequestRuleGroup';
import { ruleService } from '@services/RuleService';
import { rulesSelectors, useRulesStore } from '../store/rules';
import { snackbarActions } from '../store/snackbar';

export const useExportImportRuleGroups = () => {
	const { t } = useTranslation();

	const exportRuleGroup = useCallback((ruleGroupId: string) => {
		const ruleGroup = rulesSelectors.getRuleGroupByID(ruleGroupId)(useRulesStore.getState());

		if (!ruleGroup) {
			return;
		}
		const ruleGroupName = ruleGroup.name;
		const element = document.createElement('a');
		element.setAttribute(
			'href',
			'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify([ruleGroup])),
		);
		element.setAttribute('download', `${ruleGroupName}_${ruleGroupId}.json`);

		element.style.display = 'none';
		document.body.appendChild(element);

		element.click();

		document.body.removeChild(element);
	}, []);

	const exportAllRuleGroups = useCallback(() => {
		const ruleGroups = rulesSelectors.getAllRuleGroups(useRulesStore.getState());

		const element = document.createElement('a');
		element.setAttribute(
			'href',
			'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(ruleGroups)),
		);
		element.setAttribute('download', 'rules.json');

		element.style.display = 'none';
		document.body.appendChild(element);

		element.click();

		document.body.removeChild(element);
	}, []);

	const importRuleGroups = useCallback(() => {
		const element = document.createElement('input');
		element.setAttribute('type', 'file');
		element.setAttribute('accept', '.json');

		element.style.display = 'none';
		document.body.appendChild(element);

		element.addEventListener('change', async () => {
			const file = element.files?.[0];

			if (!file) {
				return;
			}

			try {
				const fileText = await file.text();
				const ruleGroups = JSON.parse(fileText);

				if (ruleGroups && Array.isArray(ruleGroups) && ruleGroups.every(RequestRuleGroupGuard.is)) {
					await ruleService.pushRuleGroup(
						...ruleGroups.map((group, index) => ({
							...group,
							id: (Date.now() + index).toString(32),
						})),
					);
					snackbarActions.openSuccess(t('importExportSnackbar.successMessage', { count: ruleGroups.length }));
				} else {
					snackbarActions.openError(t('importExportSnackbar.invalidFileMessage'));
				}
			} catch (error) {
				snackbarActions.openError(t('importExportSnackbar.errorMessage'));
				console.error(error);
			}
		});
		element.click();

		document.body.removeChild(element);
	}, [t]);

	return {
		exportAllRuleGroups,
		exportRuleGroup,
		importRuleGroups,
	};
};
