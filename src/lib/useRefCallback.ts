import { useCallback, useEffect, useRef } from "react";

export const useRefCallback = <T extends (...args: any[]) => any>(
	callback?: T,
) => {
	const callbackRef = useRef(callback);

	const referredCallback = useCallback((...args: Parameters<T>) => {
		return callbackRef.current?.(...args);
	}, []);

	useEffect(() => {
		callbackRef.current = callback;
	}, [callback]);

	return referredCallback;
};
