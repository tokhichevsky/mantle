export enum InjectingScriptOrder {
	DEFER = 'DEFER',
	ASYNC = 'ASYNC',
	DEFAULT = 'DEFAULT',
}

export enum InjectingScriptMode {
	CODE = 'CODE',
	URL = 'URL',
}

export type InjectingScript = {
	order: InjectingScriptOrder;
	mode: InjectingScriptMode;
	url?: string;
	code?: string;
};
