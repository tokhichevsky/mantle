import { useCallback, useState } from "react";

export const usePromiseAction = (action: () => Promise<any>) => {
	const [isFetching, setIsFetching] = useState<boolean>(false);

	const make = useCallback(async () => {
		if (isFetching) {
			return;
		}

		try {
			setIsFetching(true);
			await action();
		} catch (error) {
			console.error(error);
		} finally {
			setIsFetching(false);
		}
	}, [action, isFetching]);

	return {
		isFetching,
		make,
	};
};
