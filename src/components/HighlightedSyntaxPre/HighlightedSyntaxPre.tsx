import { classNames } from '@vkontakte/vkui';
import { type Ref, useMemo } from 'react';
import s from './HighlightedSyntaxPre.module.css';
import { highlightJavascriptSyntax } from './highlighters/js';
import { highlightJsonSyntax } from './highlighters/json';
import { highlightRegexSubstitutionSyntax } from './highlighters/regex-substitution/highlighter';
import { highlightRegexSyntax } from './highlighters/regex/highlighter';
import { highlightUrlPatternSyntax } from './highlighters/url-pattern/highlighter';

type HighlightedSyntaxPreProps = {
	className?: string;
	value: string;
	type: 'js' | 'json' | 'regex' | 'regex-substitution' | 'url-pattern';
	ref?: Ref<HTMLPreElement>;
};

export const HighlightedSyntaxPre = (props: HighlightedSyntaxPreProps) => {
	const { className, type, ref, value } = props;

	const highlightSyntax = useMemo(() => {
		switch (type) {
			case 'js':
				return highlightJavascriptSyntax;
			case 'json':
				return highlightJsonSyntax;
			case 'regex':
				return highlightRegexSyntax;
			case 'url-pattern':
				return highlightUrlPatternSyntax;
			case 'regex-substitution':
				return highlightRegexSubstitutionSyntax;
		}
	}, [type]);

	const highlightedText = useMemo(() => {
		return highlightSyntax(value);
	}, [highlightSyntax, value]);

	return (
		<pre ref={ref} className={classNames(className, s.root)} dangerouslySetInnerHTML={{ __html: highlightedText }} />
	);
};
