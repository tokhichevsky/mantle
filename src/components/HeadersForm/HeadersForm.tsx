import { FIELD_ERROR } from '@constant/fieldError';
import { classNames, FormItem, FormLayoutGroup, FormStatus, Spacing } from '@vkontakte/vkui';
import { type ChangeEvent, type ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { FETCH_TYPE_OPTIONS } from '@constant/fetchType';
import { getUniqueId } from '@lib/getUniqueId';
import { useRefCallback } from '@lib/useRefCallback';
import { FetchType } from '@models/FetchType';
import { type ModifyHeaderInfo, ModifyHeaderOperation } from '@models/ModifyHeaderInfo';
import { Button } from '@uikit/Button';
import { useTranslation } from 'react-i18next';
import { ModifyHeaderForm } from '../ModifyHeaderForm';
import s from './HeadersForm.module.css';
import { Select } from '@uikit/Select';

export type HeadersFormValue = {
	fetchType: FetchType;
	headers: ModifyHeaderInfo[];
};

type HeadersFormProps = {
	className?: string;
	data: HeadersFormValue;
	onChange?: (headers: HeadersFormValue) => void;
	onError?: (error: ReactNode) => void;
};

const DEFAULT_HEADER: Omit<ModifyHeaderInfo, 'id'> = {
	operation: ModifyHeaderOperation.SET,
	header: 'ACCEPT',
	value: '*',
};

export const HeadersForm = (props: HeadersFormProps) => {
	const { className, data, onChange: _onChange, onError: _onError } = props;
	const [value, setValue] = useState(data);
	const onChange = useRefCallback(_onChange);
	const onError = useRefCallback(_onError);
	const { t } = useTranslation();

	const typeChangeHandler = useCallback((_: ChangeEvent<HTMLSelectElement>, value: unknown) => {
		setValue((prevState) => ({
			...prevState,
			fetchType: value as FetchType,
		}));
	}, []);

	const headerAddHandler = useCallback(() => {
		setValue((prevState) => {
			return {
				...prevState,
				headers: [...prevState.headers, { ...DEFAULT_HEADER, id: getUniqueId() }],
			};
		});
	}, []);

	const headerChangeHandler = useCallback((value: ModifyHeaderInfo, index: number) => {
		setValue((prevState) => {
			const newHeaders = [...prevState.headers];
			newHeaders[index] = value;

			return {
				...prevState,
				headers: newHeaders,
			};
		});
	}, []);

	const headerRemoveHandler = useCallback((index: number) => {
		setValue((prevState) => {
			const newHeaders = [...prevState.headers];
			newHeaders.splice(index, 1);

			return {
				...prevState,
				headers: newHeaders,
			};
		});
	}, []);

	const headersError = useMemo(() => {
		if (value.headers.length === 0) {
			return FIELD_ERROR.AT_LEAST_ONE_HEADER;
		}

		if (new Set(value.headers.map((item) => item.header.toLowerCase())).size !== value.headers.length) {
			return FIELD_ERROR.HEADERS_MUST_BE_UNIQUE;
		}
	}, [value.headers]);

	useEffect(() => {
		onChange?.(value);
	}, [onChange, value]);

	useEffect(() => {
		onError?.(headersError);
	}, [headersError, onError]);

	return (
		<div className={classNames(className, s.root)}>
			<FormLayoutGroup mode="horizontal" className={s.top}>
				<FormItem top={t('headerForm.fetchTypeLabel')} noPadding>
					<Select options={FETCH_TYPE_OPTIONS} value={value.fetchType} onChange={typeChangeHandler} />
				</FormItem>
				<Button className={s.addButton} size="l" onClick={headerAddHandler}>
					{t('headerForm.addHeaderBtn')}
				</Button>
			</FormLayoutGroup>
			<Spacing size={12} />
			{headersError && (
				<FormStatus className={s.error} mode="error">
					{headersError}
				</FormStatus>
			)}
			<div className={s.headers}>
				{value.headers.map((header, index) => (
					<ModifyHeaderForm
						key={header.id + index.toString()}
						data={header}
						fetchType={value.fetchType}
						removable={value.headers.length > 1}
						onChange={(value) => headerChangeHandler(value, index)}
						onRemove={() => headerRemoveHandler(index)}
					/>
				))}
			</div>
		</div>
	);
};
