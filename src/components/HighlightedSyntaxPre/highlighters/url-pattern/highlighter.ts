import { escapeHTML } from '../../../../lib/escapeHTML';
import s from './url-pattern.module.css';

export const highlightUrlPatternSyntax = (text: string) => {
	const result: string[] = [];
	let i = 0;
	const length = text.length;

	let currentToken = '';

	// Вспомогательная функция для добавления токена с классом
	const addToken = (text: string, className: keyof typeof s) => {
		if (text) {
			result.push(`<span class="${s[className]}">${text}</span>`);
		}
	};

	while (i < length) {
		const char = text[i];
		const nextChar = text[i + 1];

		if (char === '|' && nextChar !== '|') {
			currentToken = char;
			addToken(currentToken, 'anchor');

			currentToken = '';

			i++;
			continue;
		}

		if (char === '|' && nextChar === '|') {
			currentToken += char + nextChar;

			addToken(currentToken, 'domainAnchor');

			currentToken = '';

			i += 2;
			continue;
		}

		if (char === '^') {
			currentToken = char;

			addToken(currentToken, 'character');

			currentToken = '';

			i++;
			continue;
		}

		if (char === '*') {
			currentToken = char;

			addToken(currentToken, 'character');

			currentToken = '';

			i++;
			continue;
		}

		result.push(escapeHTML(char));
		i++;
	}

	return result.join('');
};
