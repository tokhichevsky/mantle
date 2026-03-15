import { FetchType } from '../FetchType';

export enum ModifyTransformType {
	JSON = 'json',
	APPLY_JAVASCRIPT = 'apply_javascript',
}

export enum ModifyTargetType {
	XHR = 'xhr',
	FETCH = 'fetch',
}

export type ModifyFetchInfo = {
	fetchType: FetchType;
	targetType: ModifyTargetType;
	transformType: ModifyTransformType;
	value: string;
	status: number;
	method: string;
};
