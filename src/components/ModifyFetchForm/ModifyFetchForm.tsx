import { classNames, FormItem, FormLayoutGroup, FormStatus, Input, Spacing } from '@vkontakte/vkui';
import { type ChangeEvent, type ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { FETCH_TYPE_OPTIONS } from '../../constant/fetchType';
import { MODIFY_METHOD_OPTIONS } from '../../constant/modifyMethod';
import {
	DEFAULT_MODIFY_JSON_VALUE,
	DEFAULT_MODIFY_REQUEST_FETCH_APPLY_JAVASCRIPT_VALUE,
	DEFAULT_MODIFY_RESPONSE_FETCH_APPLY_JAVASCRIPT_VALUE,
	MODIFY_TRANSFORM_TYPE_OPTIONS,
} from '../../constant/modifyTransform';
import { useRefCallback } from '../../lib/useRefCallback';
import { FetchType } from '../../models/FetchType';
import { type ModifyFetchInfo, ModifyTransformType } from '../../models/ModifyFetch';
import { Select } from '../../uikit/Select/Select';
import { CodeEditor } from '../CodeEditor';
import s from './ModifyFetchForm.module.css';

type ModifyFetchFormProps = {
	className?: string;
	value: ModifyFetchInfo;
	onChange?: (headers: ModifyFetchInfo) => void;
	onError?: (error: ReactNode) => void;
};

const getDefaultValue = (params: { transformType: ModifyTransformType; fetchType: FetchType }) => {
	if (params.transformType === ModifyTransformType.JSON) {
		return DEFAULT_MODIFY_JSON_VALUE;
	}

	if (params.fetchType === FetchType.REQUEST) {
		return DEFAULT_MODIFY_REQUEST_FETCH_APPLY_JAVASCRIPT_VALUE;
	}

	return DEFAULT_MODIFY_RESPONSE_FETCH_APPLY_JAVASCRIPT_VALUE;
};

export const ModifyFetchForm = (props: ModifyFetchFormProps) => {
	const { className, value: _value, onChange: _onChange, onError: _onError } = props;
	const [value, setValue] = useState(_value);
	const onChange = useRefCallback(_onChange);
	const onError = useRefCallback(_onError);

	const transformTypeChangeHandler = useCallback((_: ChangeEvent<HTMLSelectElement>, value: unknown) => {
		setValue((prevState) => ({
			...prevState,
			transformType: value as ModifyTransformType,
			value: getDefaultValue({
				transformType: value as ModifyTransformType,
				fetchType: prevState.fetchType,
			}),
		}));
	}, []);

	const statusChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		const status = parseInt(event.target.value.replace(/\D/g, ''));

		setValue((prevState) => ({
			...prevState,
			status,
		}));
	}, []);

	const methodChangeHandler = useCallback((_: unknown, value: unknown) => {
		setValue((prevState) => ({
			...prevState,
			method: value as string,
		}));
	}, []);

	const fetchTypeChangeHandler = useCallback((_: ChangeEvent<HTMLSelectElement>, value: unknown) => {
		setValue((prevState) => ({
			...prevState,
			fetchType: value as FetchType,
			value: getDefaultValue({
				fetchType: value as FetchType,
				transformType: prevState.transformType,
			}),
		}));
	}, []);

	const changeHandler = useCallback((value: string) => {
		setValue((prevState) => ({
			...prevState,
			value,
		}));
	}, []);

	const statusError = useMemo(() => {
		if (!/^\d{3}$/g.test(value.status.toString())) {
			return 'Неправильное значение';
		}
	}, [value.status]);

	const modifyError = useMemo(() => {
		if (!value.value) {
			return 'Обязательно для заполнения';
		}

		if (value.transformType === ModifyTransformType.JSON) {
			try {
				JSON.parse(value.value);
			} catch {
				return 'Неправильный JSON';
			}
		}
	}, [value.transformType, value.value]);

	const error = statusError || modifyError;

	useEffect(() => {
		onChange?.(value);
	}, [onChange, value]);

	useEffect(() => {
		onError?.(error);
	}, [error, onError]);

	return (
		<div className={classNames(className, s.root)}>
			<FormLayoutGroup mode="horizontal" className={s.top}>
				<FormItem top="Тип" noPadding>
					<Select options={FETCH_TYPE_OPTIONS} value={value.fetchType} onChange={fetchTypeChangeHandler} />
				</FormItem>
				<FormItem top="Способ" noPadding>
					<Select
						options={MODIFY_TRANSFORM_TYPE_OPTIONS}
						value={value.transformType}
						onChange={transformTypeChangeHandler}
					/>
				</FormItem>
				{value.transformType === ModifyTransformType.JSON && (
					<FormItem top="Метод" noPadding>
						<Select options={MODIFY_METHOD_OPTIONS} value={value.method} onChange={methodChangeHandler} />
					</FormItem>
				)}
				{value.transformType === ModifyTransformType.JSON && (
					<FormItem top="Статус" status={statusError ? 'error' : 'default'} bottom={statusError} noPadding>
						<Input value={value.status} type="number" onChange={statusChangeHandler} />
					</FormItem>
				)}
			</FormLayoutGroup>
			<Spacing size={12} />
			{modifyError && (
				<FormStatus className={s.error} mode="error">
					{modifyError}
				</FormStatus>
			)}
			<div className={s.editor}>
				{value.transformType === ModifyTransformType.APPLY_JAVASCRIPT && (
					<CodeEditor type="js" value={value.value} onChange={changeHandler} />
				)}
				{value.transformType === ModifyTransformType.JSON && (
					<CodeEditor type="json" value={value.value} onChange={changeHandler} />
				)}
			</div>
		</div>
	);
};
