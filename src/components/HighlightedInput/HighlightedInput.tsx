import { classNames, FormField, type InputProps, UnstyledTextField } from '@vkontakte/vkui';
import { type UIEvent, useRef } from 'react';
import { HighlightedSyntaxPre } from '../HighlightedSyntaxPre';
import s from './HighlightedInput.module.css';

type HighlightedInputProps = Omit<InputProps, 'type' | 'value'> & {
	type: 'regex' | 'url-pattern' | 'regex-substitution';
	value?: string;
};

export const HighlightedInput = (props: HighlightedInputProps) => {
	const {
		type,
		style,
		className,
		before,
		after,
		getRef,
		getRootRef,
		disabled,
		align,
		mode,
		status,
		value = '',
		...inputProps
	} = props;

	const preRef = useRef<HTMLPreElement>(null);

	const handleScroll = (event: UIEvent<HTMLInputElement>) => {
		if (preRef.current) {
			preRef.current.scrollLeft = event.currentTarget.scrollLeft;
		}
	};

	return (
		<FormField
			style={style}
			className={classNames(
				s.host,
				align === 'right' && s.alignRight,
				align === 'center' && s.alignCenter,
				before && s.hasBefore,
				after && s.hasAfter,
				className,
			)}
			getRootRef={getRootRef}
			before={before}
			after={after}
			disabled={disabled}
			mode={mode}
			status={status}
		>
			<HighlightedSyntaxPre ref={preRef} className={s.output} value={value} type={type} />
			<UnstyledTextField
				{...inputProps}
				value={value}
				disabled={disabled}
				as="input"
				type="text"
				className={s.input}
				getRootRef={getRef}
				onScroll={handleScroll}
			/>
		</FormField>
	);
};
