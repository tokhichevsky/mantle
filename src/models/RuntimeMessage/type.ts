export enum RuntimeMessageTypeName {
	MANTLE_EXTENSION = 'MANTLE_EXTENSION',
}

export enum RuntimeMessageActionName {
	RULE_STORE_UPDATED = 'RULE_STORE_UPDATED',
	APP_STORE_UPDATED = 'APP_STORE_UPDATED',
}

export type RuntimeMessage = {
	type: RuntimeMessageTypeName.MANTLE_EXTENSION;
	action: RuntimeMessageActionName;
};
