import { escapeHTML } from '../../../../lib/escapeHTML';
import s from './json.module.css';

export const highlightJsonSyntax = (text: string) => {
	const result: string[] = [];
	let i = 0;
	const length = text.length;

	// Состояния парсинга
	let inEscape = false;
	let currentToken = '';

	// Функция для определения, является ли текущая позиция началом ключа
	const isKeyStart = () => {
		let j = i - 1;
		while (j >= 0 && /\s/.test(text[j])) j--;
		return j < 0 || text[j] === '{' || text[j] === ',';
	};

	while (i < length) {
		const char = text[i];
		const nextChar = text[i + 1];

		// Обработка перевода строки
		if (char === '\n') {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}
			result.push('\n');
			i++;
			continue;
		}

		// Обработка начала строки (кавычки)
		if (char === '"') {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}

			const isKey = isKeyStart();
			let strToken = '"';
			i++;

			// Собираем содержимое строки
			while (i < length) {
				const c = text[i];
				strToken += c;

				if (c === '\\' && !inEscape) {
					inEscape = true;
				} else if (inEscape) {
					inEscape = false;
				} else if (c === '"') {
					i++;
					break;
				}
				i++;
			}

			// Подсвечиваем строку (экранируем содержимое)
			if (isKey) {
				result.push(`<span class="${s.property}">${escapeHTML(strToken)}</span>`);
			} else {
				result.push(`<span class="${s.string}">${escapeHTML(strToken)}</span>`);
			}
			continue;
		}

		// Обработка чисел
		if (/[\d.-]/.test(char) || (char === '-' && /[\d.]/.test(nextChar))) {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}

			let numToken = '';
			while (i < length && /[\d.eE+-]/.test(text[i])) {
				numToken += text[i];
				i++;
			}

			if (/^-?\d+\.?\d*([eE][+-]?\d+)?$/.test(numToken)) {
				result.push(`<span class="${s.number}">${escapeHTML(numToken)}</span>`);
			} else {
				result.push(escapeHTML(numToken));
			}
			continue;
		}

		// Обработка true/false/null
		if (/[a-zA-Z]/.test(char)) {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}

			let wordToken = '';
			while (i < length && /[a-zA-Z]/.test(text[i])) {
				wordToken += text[i];
				i++;
			}

			if (wordToken === 'true' || wordToken === 'false' || wordToken === 'null') {
				result.push(`<span class="${s.keyword}">${escapeHTML(wordToken)}</span>`);
			} else {
				result.push(escapeHTML(wordToken));
			}
			continue;
		}

		// Обработка знаков препинания
		if (/[{}[\],:]/.test(char)) {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}

			let className = s.punctuation;
			if (char === '{' || char === '}') className = s.bracket;
			if (char === '[' || char === ']') className = s.bracket;

			result.push(`<span class="${className}">${escapeHTML(char)}</span>`);
			i++;
			continue;
		}

		// Обработка пробелов (не внутри строки)
		if (/\s/.test(char)) {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}
			result.push(escapeHTML(char));
			i++;
			continue;
		}

		// Обычные символы накапливаем
		currentToken += char;
		i++;
	}

	// Добавляем последний токен
	if (currentToken) {
		result.push(escapeHTML(currentToken));
	}

	return result.join('');
};
