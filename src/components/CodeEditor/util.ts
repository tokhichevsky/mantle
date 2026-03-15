import s from './CodeEditor.module.css';

export const highlightSyntax = (text: string) => {
	const result: string[] = [];
	let i = 0;
	const length = text.length;

	// Состояния парсинга
	let inString = false;
	let stringChar = '';
	let inLineComment = false;
	let inBlockComment = false;
	let currentToken = '';

	const keywords = new Set([
		'function',
		'const',
		'let',
		'var',
		'if',
		'else',
		'for',
		'while',
		'return',
		'class',
		'this',
		'new',
		'try',
		'catch',
		'finally',
		'throw',
		'switch',
		'case',
		'break',
		'continue',
		'default',
		'typeof',
		'instanceof',
		'void',
		'delete',
		'export',
		'import',
		'from',
		'as',
		'extends',
		'super',
		'static',
		'public',
		'private',
		'protected',
		'implements',
		'interface',
		'enum',
		'package',
		'yield',
		'await',
		'async',
	]);

	const flushToken = () => {
		if (!currentToken) return;

		if (inLineComment || inBlockComment) {
			result.push(`<span class="${s.comment}">${currentToken}</span>`);
		} else if (inString) {
			result.push(`<span class="${s.string}">${currentToken}</span>`);
		} else {
			// Проверяем, является ли токен ключевым словом
			if (keywords.has(currentToken)) {
				result.push(`<span class="${s.keyword}">${currentToken}</span>`);
			}
			// Проверяем, является ли токен числом
			else if (/^\d+(\.\d+)?$/.test(currentToken)) {
				result.push(`<span class="${s.number}">${currentToken}</span>`);
			}
			// Проверяем вызов функции (смотрим следующий символ)
			else {
				// Сохраняем текущую позицию для проверки следующего символа
				const nextChar = i < length ? text[i] : '';
				if (nextChar === '(' && /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(currentToken)) {
					result.push(`<span class="${s.functionCall}">${currentToken}</span>`);
				} else {
					result.push(currentToken);
				}
			}
		}
		currentToken = '';
	};

	const handleChar = (char) => {
		currentToken += char;
	};

	while (i < length) {
		const char = text[i];
		const nextChar = text[i + 1];
		const prevChar = text[i - 1];

		// Обработка перевода строки
		if (char === '\n') {
			flushToken();
			result.push(`<span class="${s.newline}">\n</span>`);
			inLineComment = false; // Сбрасываем однострочный комментарий при переводе строки
			i++;
			continue;
		}

		// Обработка комментариев
		if (!inString && !inBlockComment && char === '/' && nextChar === '/') {
			flushToken();
			inLineComment = true;
			handleChar(char);
			i++;
			continue;
		}

		if (!inString && !inBlockComment && char === '/' && nextChar === '*') {
			flushToken();
			inBlockComment = true;
			handleChar(char);
			i++;
			continue;
		}

		if (inBlockComment && char === '*' && nextChar === '/') {
			handleChar(char);
			i++;
			handleChar(text[i]);
			flushToken();
			inBlockComment = false;
			i++;
			continue;
		}

		// Обработка строк
		if (!inString && !inLineComment && !inBlockComment && (char === '"' || char === "'")) {
			flushToken();
			inString = true;
			stringChar = char;
			handleChar(char);
			i++;
			continue;
		}

		if (inString && char === stringChar && prevChar !== '\\') {
			handleChar(char);
			flushToken();
			inString = false;
			i++;
			continue;
		}

		// Обработка чисел (только вне строк и комментариев)
		if (!inString && !inLineComment && !inBlockComment && /\d/.test(char)) {
			// Проверяем, является ли это началом числа
			if (currentToken === '' || !/^[a-zA-Z_]/.test(currentToken)) {
				flushToken();
				while (i < length && /[\d.]/.test(text[i])) {
					currentToken += text[i];
					i++;
				}
				flushToken();
				continue;
			}
		}

		// Обработка ключевых слов и идентификаторов
		if (!inString && !inLineComment && !inBlockComment && /[a-zA-Z_]/.test(char)) {
			flushToken();
			while (i < length && /[a-zA-Z0-9_]/.test(text[i])) {
				currentToken += text[i];
				i++;
			}

			// Проверяем, является ли токен ключевым словом
			if (keywords.has(currentToken)) {
				result.push(`<span class="${s.keyword}">${currentToken}</span>`);
				currentToken = '';
			} else {
				// Проверяем, является ли это функцией (после слова function)
				const lastTokens = result.filter((token) => !/^\s+$/.test(token));

				const prevToken = lastTokens[lastTokens.length - 1];

				if (prevToken && prevToken.includes('function')) {
					result.push(`<span class="${s.function}">${currentToken}</span>`);
					currentToken = '';
				} else {
					// Обычный идентификатор, проверяем вызов функции
					if (i < length && text[i] === '(') {
						result.push(`<span class="${s.functionCall}">${currentToken}</span>`);
						currentToken = '';
					} else {
						result.push(currentToken);
						currentToken = '';
					}
				}
			}
			continue;
		}

		// Обычные символы
		handleChar(char);
		i++;
	}

	// Добавляем последний токен
	if (currentToken != null) {
		if (inLineComment || inBlockComment) {
			result.push(`<span class="${s.comment}">${currentToken}</span>`);
		} else if (inString) {
			result.push(`<span class="${s.string}">${currentToken}</span>`);
		} else if (keywords.has(currentToken)) {
			result.push(`<span class="${s.keyword}">${currentToken}</span>`);
		} else if (/^\d+(\.\d+)?/.test(currentToken)) {
			result.push(`<span class="${s.number}">${currentToken}</span>`);
		} else if (currentToken === '') {
			result.push(`<span class="${s.newline}">\n</span>`);
		} else {
			result.push(currentToken);
		}
	}

	return result.join('');
};
