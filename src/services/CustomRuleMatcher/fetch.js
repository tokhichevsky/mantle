window.originalFetch = window.originalFetch ?? window.fetch;

if (!window._mantle_helpers_) {
	window._mantle_helpers_ = {};
}

window._mantle_helpers_.logModify = (actionMessage, url, method, extra = '') => {
	const styles = {
		prefix: 'background: black; color: white; font-weight: bold; padding: 2px 6px; border-radius: 3px;',
		url: 'color: #2196F3; font-weight: bold;',
		method: 'color: #FF9800; font-weight: bold;',
		text: 'color: inherit;',
	};

	const prefix = '%c[Mantle]%c';
	const message = ` ${actionMessage} %c${method.toUpperCase()} %c${url} %c${extra}`;

	console.log(
		prefix + message,
		styles.prefix,
		styles.text, // сброс для обычного текста
		styles.method, // стиль для метода
		styles.url, // стиль для URL
		styles.text,
	);
};

window._mantle_helpers_.getRule = (url, fetchType) => {
	if (!window._mantle_ || !window._mantle_.modifyRules) {
		return;
	}

	return window._mantle_.modifyRules.find((rule) => {
		if (
			rule.condition.filterType === 'regex' &&
			rule.condition.regexFilter &&
			rule.action.targetType === 'fetch' &&
			rule.action.fetchType === fetchType
		) {
			const regex = new RegExp(rule.condition.regexFilter, 'i');

			return regex.test(url);
		}

		return false;
	});
};

window._mantle_helpers_.modifyRequest = (method, url, request) => {
	const rule = window._mantle_helpers_.getRule(url, 'request');

	if (!rule) {
		return { request, isModified: false };
	}

	if (rule.action.transformType === 'apply_javascript' && rule.action.handle) {
		const newRequest = rule.action.handle({ method, url, request });

		return { request: newRequest, isModified: true };
	}

	if (
		rule.action.transformType === 'json' &&
		rule.action.body &&
		rule.action.method.toLowerCase() === request.method.toLowerCase()
	) {
		const newRequest = new Request(request, {
			body: rule.action.body,
			headers: {
				...request.headers,
				'Content-Type': 'application/json',
			},
		});

		return { request: newRequest, isModified: true };
	}

	return { request, isModified: false };
};

window._mantle_helpers_.modifyResponse = (method, url, request, response) => {
	const rule = window._mantle_helpers_.getRule(url, 'response');

	if (!rule) {
		return { response, isModified: false };
	}

	if (rule.action.transformType === 'apply_javascript' && rule.action.handle) {
		const newResponse = rule.action.handle({ method, url, response, request });

		return { response: newResponse, isModified: true };
	}

	if (
		rule.action.transformType === 'json' &&
		rule.action.body &&
		rule.action.method.toLowerCase() === request.method.toLowerCase()
	) {
		const newResponse = new Response(rule.action.body, {
			status: response.status,
			statusText: response.statusText,
			headers: {
				...response.headers, // сохраняем исходные заголовки
				'Content-Type': 'application/json', // переопределяем Content-Type
			},
		});

		return { response: newResponse, isModified: true };
	}

	return { response, isModified: false };
};

window._mantle_helpers_.getRequestInfo = (requestInfo, requestInit) => {
	let request;

	if (requestInit !== undefined) {
		// Если предоставлен init, создаём новый Request с объединением исходных данных и init
		request = new Request(requestInfo, requestInit);
	} else if (requestInfo instanceof Request) {
		// Без init и при наличии готового Request используем его напрямую
		request = requestInfo;
	} else {
		// Иначе создаём Request из строки/URL (метод по умолчанию GET)
		request = new Request(requestInfo);
	}

	// Извлекаем актуальные URL и метод из созданного Request
	const url = request.url;
	const method = request.method;

	return { request, url, method };
};

window.fetch = function (...args) {
	const requestInfo = window._mantle_helpers_.getRequestInfo(...args);

	const { request, isModified } = window._mantle_helpers_.modifyRequest(
		requestInfo.method,
		requestInfo.url,
		requestInfo.request,
	);
	const requestClone = request.clone();

	if (isModified) {
		window._mantle_helpers_.logModify('Request has been changed', requestInfo.url, requestInfo.method);
		window._mantle_helpers_.logModify('New request', request.url, request.method);
	}

	return window.originalFetch.call(this, request).then(async (response) => {
		const { response: newResponse, isModified } = window._mantle_helpers_.modifyResponse(
			requestClone.method,
			requestClone.url,
			requestClone,
			response,
		);

		if (isModified) {
			window._mantle_helpers_.logModify('Response has been changed', request.url, request.method);
		}

		return newResponse;
	});
};
