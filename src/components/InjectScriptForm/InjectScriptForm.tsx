import { FIELD_ERROR } from '@constant/fieldError';
import { classNames, FormItem, FormLayoutGroup, FormStatus, Input, Spacing } from '@vkontakte/vkui';
import { type ChangeEvent, type ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { INJECTING_SCRIPT_MODE_OPTIONS } from '@constant/injectingScriptMode';
import { INJECTING_SCRIPT_ORDER_OPTIONS } from '@constant/injectingScriptOrder';
import { useRefCallback } from '@lib/useRefCallback';
import { validateURL } from '@lib/validateURL';
import { type InjectingScript, InjectingScriptMode, InjectingScriptOrder } from '@models/InjectingScript';
import { useTranslation } from 'react-i18next';
import { CodeEditor } from '../CodeEditor';
import s from './InjectScriptForm.module.css';
import { Select } from '@uikit/Select';

type InjectScriptFormProps = {
	className?: string;
	value: InjectingScript;
	onChange?: (headers: InjectingScript) => void;
	onError?: (error: ReactNode) => void;
};

export const InjectScriptForm = (props: InjectScriptFormProps) => {
	const { className, value: _value, onChange: _onChange, onError: _onError } = props;
	const [value, setValue] = useState(_value);
	const onChange = useRefCallback(_onChange);
	const onError = useRefCallback(_onError);
	const { t } = useTranslation();

	const codeChangeHandler = useCallback((code: string) => {
		setValue((prevState) => ({
			...prevState,
			code,
		}));
	}, []);

	const urlChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		setValue((prevState) => ({
			...prevState,
			url: event.target.value,
		}));
	}, []);

	const orderChangeHandler = useCallback((_: unknown, value: unknown) => {
		setValue((prevState) => ({
			...prevState,
			order: value as InjectingScriptOrder,
		}));
	}, []);

	const modeChangeHandler = useCallback((_: unknown, value: unknown) => {
		setValue((prevState) => ({
			...prevState,
			mode: value as InjectingScriptMode,
		}));
	}, []);

	const codeError = useMemo(() => {
		if (value.mode !== InjectingScriptMode.CODE) {
			return;
		}

		if (!value.code) {
			return FIELD_ERROR.REQUIRED;
		}
	}, [value.mode, value.code]);

	const urlError = useMemo(() => {
		if (value.mode !== InjectingScriptMode.URL) {
			return;
		}

		if (!value.url) {
			return FIELD_ERROR.REQUIRED;
		}

		if (!validateURL(value.url)) {
			return FIELD_ERROR.INVALID_URL;
		}
	}, [value.mode, value.url]);

	const error = codeError || urlError;

	useEffect(() => {
		onChange?.(value);
	}, [onChange, value]);

	useEffect(() => {
		onError?.(error);
	}, [error, onError]);

	return (
		<div className={classNames(className, s.root)}>
			<FormLayoutGroup mode="horizontal" className={s.top}>
				<FormItem top={t('injectScriptForm.orderLabel')} noPadding>
					<Select options={INJECTING_SCRIPT_ORDER_OPTIONS} value={value.order} onChange={orderChangeHandler} />
				</FormItem>
				<FormItem top={t('injectScriptForm.modeLabel')} noPadding>
					<Select options={INJECTING_SCRIPT_MODE_OPTIONS} value={value.mode} onChange={modeChangeHandler} />
				</FormItem>
			</FormLayoutGroup>
			<Spacing size={12} />
			{value.mode === InjectingScriptMode.URL && (
				<FormItem
					top={t('injectScriptForm.urlLabel')}
					status={urlError ? 'error' : 'default'}
					bottom={urlError}
					noPadding
				>
					<Input type="url" value={value.url} onChange={urlChangeHandler} />
				</FormItem>
			)}

			{codeError && (
				<FormStatus className={s.error} mode="error">
					{error}
				</FormStatus>
			)}
			{value.mode === InjectingScriptMode.CODE && (
				<div className={s.editor}>
					<CodeEditor type="js" value={value.code ?? ''} onChange={codeChangeHandler} />
				</div>
			)}
		</div>
	);
};
