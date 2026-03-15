import { type RuntimeMessage, RuntimeMessageActionName, RuntimeMessageTypeName } from './type';

export const RuntimeMessageGuard = {
	is(data: unknown): data is RuntimeMessage {
		return (
			typeof data === 'object' &&
			data != null &&
			'type' in data &&
			data.type === RuntimeMessageTypeName.MANTLE_EXTENSION &&
			'action' in data &&
			Object.values(RuntimeMessageActionName).includes(data.action as RuntimeMessageActionName)
		);
	},
};
