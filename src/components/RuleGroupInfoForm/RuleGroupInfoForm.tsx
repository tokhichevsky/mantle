import { classNames, FormItem, Group, Header, Input } from '@vkontakte/vkui';
import { type ChangeEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { useRefCallback } from '../../lib/useRefCallback';
import type { RequestRuleGroup } from '../../models/RequestRuleGroup';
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
			return 'Обязательное поле';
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
		<Group className={classNames(s.root, { [s.rootInvalid]: !isValid })} separator="hide" header={<Header>Описание группы правил</Header>}>
			<div>
				<FormItem top="Название" status={nameError ? 'error' : 'default'} bottom={nameError}>
					<Input value={value.name} onChange={nameChangeHandler} />
				</FormItem>

				<FormItem top="Описание">
					<Input value={value.description} onChange={descriptionChangeHandler} />
				</FormItem>
			</div>
		</Group>
	);
};
