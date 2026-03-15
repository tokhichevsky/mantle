import type { ModifyHeaderInfo } from "./type.ts";

export const ModifyHeaderInfoConverter = {
	toDeclarativeNetRequestModifyHeaderInfo(
		data: ModifyHeaderInfo,
	): chrome.declarativeNetRequest.ModifyHeaderInfo {
		return {
			header: data.header,
			value: data.value,
			operation: data.operation,
		};
	},
};
