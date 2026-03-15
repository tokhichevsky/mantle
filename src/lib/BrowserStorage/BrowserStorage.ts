import { getBrowserType } from '../getBrowserType';

type BrowserStorageConstructorParams<T> = {
	storageName: string;
	defaultValue: T;
};

type EventListenerMap<T> = { update: ((data: T) => void)[] };
type EventName = keyof EventListenerMap<any>;
type EventListener<Name extends EventName, T> = EventListenerMap<T>[Name][0];

export class BrowserStorage<T> {
	private localStorage: browser.storage.StorageArea | chrome.storage.StorageArea;

	private listeners: EventListenerMap<T> = {
		update: [],
	};

	storageName: string;
	defaultValue: T;

	constructor(params: BrowserStorageConstructorParams<T>) {
		const browserType = getBrowserType();

		if (browserType === 'unknown') {
			throw new Error('unknown browser type');
		}

		if (browserType === 'chrome') {
			this.localStorage = chrome.storage.local;
		} else {
			this.localStorage = browser.storage.local;
		}

		this.storageName = params.storageName;
		this.defaultValue = params.defaultValue;
	}

	async get(): Promise<T> {
		const result = await this.localStorage.get([this.storageName]);

		return result[this.storageName] ?? this.defaultValue;
	}

	async set(value: T | ((prevState: T) => T)): Promise<void> {
		if (typeof value === 'function') {
			const data = await this.get();
			const result = (value as (prevState: T) => T)(data);
			await this.localStorage.set({ [this.storageName]: result });
			this.emitEvent('update', result);
		} else {
			await this.localStorage.set({ [this.storageName]: value });
			this.emitEvent('update', value);
		}
	}

	addEventListener<Name extends EventName>(event: Name, listener: EventListener<Name, T>) {
		this.listeners[event].push(listener);
	}

	removeEventListener<Name extends EventName>(event: Name, listener: EventListener<Name, T>) {
		this.listeners[event] = this.listeners[event].filter((listenerItem) => listenerItem !== listener);
	}

	private emitEvent<Name extends EventName>(event: Name, data: Parameters<EventListener<Name, T>>[0]) {
		this.listeners[event].forEach((listenerItem) => listenerItem(data));
	}
}
