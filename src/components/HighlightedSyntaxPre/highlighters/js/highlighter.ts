import { escapeHTML } from '../../../../lib/escapeHTML';
import s from './javascript.module.css';

export const highlightJavascriptSyntax = (text: string) => {
	const result: string[] = [];
	let i = 0;
	const length = text.length;

	// Состояния
	let inString = false;
	let stringChar = '';
	let inLineComment = false;
	let inBlockComment = false;
	let currentToken = '';

	// Флаг для подсветки имени функции после ключевого слова "function"
	let nextIsFunction = false;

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
		'true',
		'false',
	]);

	// Единственное место классификации токена
	const flushToken = () => {
		if (!currentToken) return;

		if (inLineComment || inBlockComment) {
			result.push(`<span class="${s.comment}">${currentToken}</span>`);
		} else if (inString) {
			result.push(`<span class="${s.string}">${currentToken}</span>`);
		} else {
			// Токен вне строк и комментариев
			if (keywords.has(currentToken)) {
				result.push(`<span class="${s.keyword}">${currentToken}</span>`);
				// Если это ключевое слово "function", следующий идентификатор будет именем функции
				if (currentToken === 'function') {
					nextIsFunction = true;
				}
			} else if (/^-?\d+(\.\d+)?$/.test(currentToken)) {
				result.push(`<span class="${s.number}">${currentToken}</span>`);
			} else if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(currentToken)) {
				// Идентификатор: определяем, имя функции или вызов
				if (nextIsFunction) {
					result.push(`<span class="${s.function}">${currentToken}</span>`);
					nextIsFunction = false;
				} else {
					// Проверяем, является ли это вызовом функции (следующий непробельный символ — '(')
					let j = i;
					while (j < length && /\s/.test(text[j])) j++;
					const isFunctionCall = j < length && text[j] === '(';
					if (isFunctionCall) {
						result.push(`<span class="${s.functionCall}">${currentToken}</span>`);
					} else {
						result.push(currentToken);
					}
				}
			} else {
				result.push(currentToken);
			}
		}
		currentToken = '';
	};

	while (i < length) {
		const char = text[i];
		const nextChar = text[i + 1];
		const prevChar = text[i - 1];

		// Перевод строки
		if (char === '\n') {
			flushToken();
			result.push('\n'); // можно обернуть в span, если нужна особая стилизация
			inLineComment = false; // однострочный комментарий заканчивается
			i++;
			continue;
		}

		// Начало однострочного комментария
		if (!inString && !inBlockComment && char === '/' && nextChar === '/') {
			flushToken();
			inLineComment = true;
			currentToken += char;
			i++;
			continue;
		}

		// Начало многострочного комментария
		if (!inString && !inBlockComment && char === '/' && nextChar === '*') {
			flushToken();
			inBlockComment = true;
			currentToken += char;
			i++;
			continue;
		}

		// Конец многострочного комментария
		if (inBlockComment && char === '*' && nextChar === '/') {
			currentToken += char;
			i++;
			currentToken += text[i];
			flushToken();
			inBlockComment = false;
			i++;
			continue;
		}

		// Начало строки
		if (!inString && !inLineComment && !inBlockComment && (char === '"' || char === "'")) {
			flushToken();
			inString = true;
			stringChar = char;
			currentToken += char;
			i++;
			continue;
		}

		// Конец строки
		if (inString && char === stringChar && prevChar !== '\\') {
			currentToken += char;
			flushToken();
			inString = false;
			i++;
			continue;
		}

		// Если мы внутри комментария или строки, просто добавляем символ
		if (inLineComment || inBlockComment || inString) {
			currentToken += char;
			i++;
			continue;
		}

		// Обработка чисел (начинаются с цифры)
		if (/\d/.test(char)) {
			flushToken();
			while (i < length && /[\d.]/.test(text[i])) {
				currentToken += text[i];
				i++;
			}
			flushToken(); // flushToken классифицирует как число
			continue;
		}

		// Обработка букв и подчёркивания (идентификаторы)
		if (/[a-zA-Z_]/.test(char)) {
			flushToken();
			while (i < length && /[a-zA-Z0-9_]/.test(text[i])) {
				currentToken += text[i];
				i++;
			}
			flushToken(); // flushToken определит, ключевое слово, функция или вызов
			continue;
		}

		// Обработка специальных символов (операторы, скобки и т.д.)
		flushToken();
		result.push(escapeHTML(char)); // экранируем и добавляем как есть
		i++;
	}

	// Последний токен
	flushToken();

	return result.join('');
};
