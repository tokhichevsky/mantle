import { classNames, FormItem, FormLayoutGroup, Input } from '@vkontakte/vkui';
import { type ChangeEvent, useCallback, useEffect, useState } from 'react';
import {
	MODIFY_REQUEST_HEADER_OPERATION_OPTIONS,
	MODIFY_RESPONSE_HEADER_OPERATION_OPTIONS,
} from '@constant/modifyHeaderOperation';
import { useRefCallback } from '@lib/useRefCallback';
import { FetchType } from '@models/FetchType';
import { type ModifyHeaderInfo, ModifyHeaderOperation } from '@models/ModifyHeaderInfo';
import { Select } from '@uikit/Select';
import { useTranslation } from 'react-i18next';
import s from './ModifyHeaderForm.module.css';

export type ModifyHeaderFormProps = {
	data: ModifyHeaderInfo;
	onChange?: (data: ModifyHeaderInfo) => void;
	className?: string;
	onRemove?: () => void;
	fetchType: FetchType;
	removable?: boolean;
};

export const ModifyHeaderForm = (props: ModifyHeaderFormProps) => {
	const { className, data, onChange: _onChange, removable, onRemove, fetchType } = props;
	const [value, setValue] = useState(data);
	const onChange = useRefCallback(_onChange);
	const { t } = useTranslation();

	const operationChangeHandler = useCallback((_: ChangeEvent<HTMLSelectElement>, value: unknown) => {
		setValue((prevState) => ({
			...prevState,
			operation: value as ModifyHeaderOperation,
			value: value === ModifyHeaderOperation.REMOVE ? undefined : prevState.value,
		}));
	}, []);

	const headerChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		setValue((prevState) => ({
			...prevState,
			header: event.target.value,
		}));
	}, []);

	const valueChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		setValue((prevState) => ({
			...prevState,
			value: event.target.value,
		}));
	}, []);

	useEffect(() => {
		onChange?.(value);
	}, [onChange, value]);

	return (
		<FormLayoutGroup
			className={classNames(className, s.root)}
			mode="horizontal"
			removable={removable}
			onRemove={onRemove}
		>
			<FormItem top={t('modifyHeaderForm.operationLabel')}>
				<Select
					value={value.operation}
					options={
						fetchType === FetchType.REQUEST
							? MODIFY_REQUEST_HEADER_OPERATION_OPTIONS
							: MODIFY_RESPONSE_HEADER_OPERATION_OPTIONS
					}
					onChange={operationChangeHandler}
				/>
			</FormItem>
			<FormItem top={t('modifyHeaderForm.headerLabel')}>
				<Input value={value.header} onChange={headerChangeHandler} />
			</FormItem>
			{value.operation !== ModifyHeaderOperation.REMOVE && (
				<FormItem top={t('modifyHeaderForm.valueLabel')}>
					<Input value={value.value} onChange={valueChangeHandler} />
				</FormItem>
			)}
		</FormLayoutGroup>
	);
};
