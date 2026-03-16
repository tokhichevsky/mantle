import { FIELD_ERROR } from '@constant/fieldError';
import { classNames, FormItem, Group, Header, Input } from '@vkontakte/vkui';
import { type ChangeEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { useRefCallback } from '@lib/useRefCallback';
import type { RequestRuleGroup } from '@models/RequestRuleGroup';
import { useTranslation } from 'react-i18next';
import s from './RuleGroupInfoForm.module.css';

type FormValue = Pick<RequestRuleGroup, 'name' | 'description'>;

type RuleFormProps = {
	data: RequestRuleGroup;
	onChange: (data: Partial<RequestRuleGroup>) => void;
	onValidityChange?: (isValid: boolean) => void;
};

export const RuleGroupInfoForm = (props: RuleFormProps) => {
	const { data: externalValue, onChange: _onChange, onValidityChange: _onValidityChange } = props;
	const onChange = useRefCallback(_onChange);
	const onValidityChange = useRefCallback(_onValidityChange);
	const { t } = useTranslation();

	const [value, setValue] = useState<FormValue>({
		name: externalValue.name,
		description: externalValue.description,
	});

	const nameChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		setValue((prevValue) => ({ ...prevValue, name: event.target.value }));
	}, []);

	const descriptionChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		setValue((prevValue) => ({
			...prevValue,
			description: event.target.value,
		}));
	}, []);

	const nameError = useMemo(() => {
		if (!value.name) {
			return FIELD_ERROR.REQUIRED;
		}
	}, [value.name]);

	const isValid = !nameError;

	useEffect(() => {
		onChange?.(value);
	}, [isValid, onChange, value]);

	useEffect(() => {
		onValidityChange?.(isValid);
	}, [isValid, onValidityChange]);

	return (
		<Group
			className={classNames(s.root, { [s.rootInvalid]: !isValid })}
			separator="hide"
			header={<Header>{t('ruleGroupInfoForm.title')}</Header>}
		>
			<div>
				<FormItem top={t('ruleGroupInfoForm.name.label')} status={nameError ? 'error' : 'default'} bottom={nameError}>
					<Input value={value.name} onChange={nameChangeHandler} />
				</FormItem>

				<FormItem top={t('ruleGroupInfoForm.description.label')}>
					<Input value={value.description} onChange={descriptionChangeHandler} />
				</FormItem>
			</div>
		</Group>
	);
};
