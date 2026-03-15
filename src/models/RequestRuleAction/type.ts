import type { InjectingScript } from '../InjectingScript';
import type { ModifyHeaderInfo } from '../ModifyHeaderInfo';
import type { ModifyFetchInfo } from '../ModifyFetch';

export enum RuleActionType {
	/** Block the network request. */
	BLOCK = 'block',
	/** Redirect the network request. */
	REDIRECT = 'redirect',
	/** Modifies the network response/request. */
	MODIFY = 'modify',
	/** Injects script to page */
	INJECT_SCRIPT = 'inject_script',
	/** Allow the network request. The request won't be intercepted if there is an allow rule which matches it. */
	ALLOW = 'allow',
	/** Upgrade the network request url's scheme to https if the request is http or ftp. */
	UPGRADE_SCHEME = 'upgradeScheme',
	/** Modify request/response headers from the network request. */
	MODIFY_HEADERS = 'modifyHeaders',
	/** Allow all requests within a frame hierarchy, including the frame request itself. */
	ALLOW_ALL_REQUESTS = 'allowAllRequests',
}

export type ExtendedRequestRuleAction = Omit<
	chrome.declarativeNetRequest.RuleAction,
	'requestHeaders' | 'responseHeaders' | 'type'
> & {
	requestHeaders?: ModifyHeaderInfo[];
	responseHeaders?: ModifyHeaderInfo[];
	modifyFetchInfo?: ModifyFetchInfo;
	injectingScript?: InjectingScript;
	type: RuleActionType;
};

export type RequestRuleAction = Omit<chrome.declarativeNetRequest.RuleAction, 'requestHeaders' | 'responseHeaders'> & {
	requestHeaders?: ModifyHeaderInfo[];
	responseHeaders?: ModifyHeaderInfo[];
};
