import { Snackbar } from "@vkontakte/vkui";
import { snackbarSelectors, useSnackbarStore } from "../../store/snackbar";

export const SnackbarController = () => {
	const snackbars = useSnackbarStore(snackbarSelectors.getAll);

	return snackbars.map((data) => (
		<Snackbar
			onClose={data.onClose}
			before={data.before}
			after={data.after}
			placement={data.placement}
			duration={data.duration}
			key={data.id}
			action={data.action}
			onActionClick={data.onActionClick}
		>
			{data.message}
		</Snackbar>
	));
};
