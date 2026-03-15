import { escapeHTML } from '../../../../lib/escapeHTML';
import s from './regex-substitution.module.css';

export const highlightRegexSubstitutionSyntax = (text: string) => {
	return escapeHTML(text).replace(/(\\\d)/g, `<span class="${s.group}">$1</span>`);
};
