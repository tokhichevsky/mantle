import { escapeHTML } from '../../../../lib/escapeHTML';
import s from './regex.module.css';

export const highlightRegexSyntax = (text: string) => {
	const result: string[] = [];
	let i = 0;
	const length = text.length;

	// Состояния парсинга
	let inClass = false; // внутри символьного класса [abc]
	let inEscape = false; // сразу после \
	let currentToken = '';

	// Вспомогательная функция для добавления токена с классом (с экранированием)
	const addToken = (text: string, className: keyof typeof s) => {
		if (text) {
			result.push(`<span class="${s[className]}">${escapeHTML(text)}</span>`);
		}
	};

	while (i < length) {
		const char = text[i];

		// Перевод строки (просто пропускаем с сохранением)
		if (char === '\n') {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}
			result.push('\n');
			i++;
			continue;
		}

		// Пробелы вне символьного класса
		if (/\s/.test(char) && !inClass && !inEscape) {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}
			result.push(escapeHTML(char));
			i++;
			continue;
		}

		// Обработка escape-последовательностей
		if (char === '\\' && !inEscape) {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}

			inEscape = true;
			let escapeSeq = char;
			i++;

			if (i < length) {
				escapeSeq += text[i];
				i++;

				// Определяем тип escape-последовательности
				const type = /^\\[dDwWsS]$/.test(escapeSeq)
					? 'class'
					: /^\\[bB]$/.test(escapeSeq)
						? 'boundary'
						: /^\\[tfnr0]$/.test(escapeSeq)
							? 'character'
							: 'escape'; // прочие escape (например, \., \(, \))

				addToken(escapeSeq, type);
				inEscape = false;
			} else {
				addToken(escapeSeq, 'invalid');
				inEscape = false;
			}
			continue;
		}

		// Обработка начала символьного класса [
		if (char === '[' && !inClass && !inEscape) {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}

			inClass = true;

			addToken(char, 'classBoundary');

			let hasEndChar = false;
			let classToken = '';
			i++;

			// Собираем всё до закрывающей ]
			while (i < length) {
				const c = text[i];
				classToken += c;
				i++;

				if (c === '\\') {
					// Пропускаем следующий символ (экранированный)
					if (i < length) {
						classToken += text[i];
						i++;
					}
				} else if (c === ']') {
					hasEndChar = true;
					break;
				}
			}

			if (hasEndChar) {
				addToken(classToken.slice(0, -1), 'class');
				addToken(']', 'classBoundary');
			} else {
				addToken(classToken, 'class');
			}

			inClass = false;
			continue;
		}

		// Если мы внутри класса, просто добавляем символы (они уже собраны выше)
		// Эта ветка не нужна, так как мы уже обработали класс целиком.
		// Оставим на случай, если что-то пошло не так:
		if (inClass) {
			// Такого не должно случиться, но на всякий случай
			currentToken += char;
			i++;
			continue;
		}

		// Обработка квантификаторов
		if (/[*+?{]/.test(char) && !inEscape) {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}

			if (char === '{') {
				let quant = char;
				i++;
				while (i < length && /[\d,}]/.test(text[i])) {
					quant += text[i];
					if (text[i] === '}') {
						i++;
						break;
					}
					i++;
				}
				addToken(quant, 'quantifier');
			} else {
				addToken(char, 'quantifier');
				i++;
			}
			continue;
		}

		// Обработка групп ( и )
		if (char === '(' && !inEscape) {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}

			let group = char;
			i++;

			// Проверяем специальные группы (?...
			if (i < length && text[i] === '?') {
				group += text[i];
				i++;
				if (i < length && /[:=!<]/.test(text[i])) {
					group += text[i];
					i++;
					if (text[i - 1] === '<' && i < length && /[=!]/.test(text[i])) {
						group += text[i];
						i++;
					}
				}
			}

			addToken(group, 'group');
			continue;
		}

		if (char === ')' && !inEscape) {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}
			addToken(char, 'group');
			i++;
			continue;
		}

		// Обработка альтернации |
		if (char === '|' && !inEscape) {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}
			addToken(char, 'operator');
			i++;
			continue;
		}

		// Обработка якорей ^ и $
		if ((char === '^' || char === '$') && !inEscape) {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}
			addToken(char, 'anchor');
			i++;
			continue;
		}

		// Обработка точки (любой символ)
		if (char === '.' && !inEscape) {
			if (currentToken) {
				result.push(escapeHTML(currentToken));
				currentToken = '';
			}
			addToken(char, 'character');
			i++;
			continue;
		}

		// Обычные символы (литералы)
		currentToken += char;
		i++;
	}

	// Остаток обычных символов
	if (currentToken) {
		result.push(escapeHTML(currentToken));
	}

	return result.join('');
};
