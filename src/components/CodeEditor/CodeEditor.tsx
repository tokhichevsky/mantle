import { type ChangeEvent, type KeyboardEvent, type UIEvent, useEffect, useMemo, useRef, useState } from 'react';
import { EditorContainer } from '../EditorContainer/EditorContainer';
import { HighlightedSyntaxPre } from '../HighlightedSyntaxPre';
import s from './CodeEditor.module.css';

type CodeEditorProps = {
	value: string;
	onChange: (value: string) => void;
	className?: string;
	type: 'js' | 'json';
};

export const CodeEditor = (props: CodeEditorProps) => {
	const { value, onChange, className, type } = props;

	const [code, setCode] = useState(value);
	const textareaRef = useRef<HTMLTextAreaElement | null>(null);
	const preRef = useRef<HTMLPreElement | null>(null);

	const title = useMemo(() => {
		if (type === 'js') {
			return 'javascript';
		}

		if (type === 'json') {
			return 'json';
		}
	}, [type]);

	// Синхронизация прокрутки между textarea и pre
	const handleScroll = (event: UIEvent<HTMLTextAreaElement>) => {
		if (preRef.current) {
			preRef.current.scrollTop = event.currentTarget.scrollTop;
			preRef.current.scrollLeft = event.currentTarget.scrollLeft;
		}
	};

	// Обработчик изменения кода
	const handleCodeChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
		setCode(event.target.value);

		if (preRef.current) {
			preRef.current.scrollTop = event.currentTarget.scrollTop;
			preRef.current.scrollLeft = event.currentTarget.scrollLeft;
		}
	};

	// Обработчик нажатия клавиши Tab
	const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
		if (event.key === 'Tab') {
			event.preventDefault();

			const textarea = textareaRef.current;

			if (!textarea) return;

			const start = textarea.selectionStart;
			const end = textarea.selectionEnd;

			// Вставляем 2 пробела вместо табуляции
			const newCode = code.substring(0, start) + '  ' + code.substring(end);
			setCode(newCode);

			// Устанавливаем курсор после вставленных пробелов
			setTimeout(() => {
				textarea.selectionStart = textarea.selectionEnd = start + 2;
			}, 0);
		}
	};

	useEffect(() => {
		onChange(code);
	}, [code, onChange]);

	useEffect(() => {
		if (value) {
			setCode(value);
		}
	}, [value]);

	return (
		<EditorContainer title={title} className={className}>
			{/* Текстовая область для ввода */}
			<textarea
				ref={textareaRef}
				className={s.codeInput}
				value={code}
				onChange={handleCodeChange}
				onKeyDown={handleKeyDown}
				onScroll={handleScroll}
				spellCheck={false}
				wrap="off"
			/>

			<HighlightedSyntaxPre ref={preRef} className={s.codeOutput} value={code} type={type} />
		</EditorContainer>
	);
};
