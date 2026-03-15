import { Alert } from "@vkontakte/vkui";
import { alertSelectors, useAlertStore } from "../../store/alert";

export const AlertController = () => {
	const alertData = useAlertStore(alertSelectors.getData);

	if (!alertData) {
		return <></>;
	}

	return (
		<Alert
			onClose={alertData.onClose}
			title={alertData.title}
			description={alertData.description}
			actions={alertData.actions}
			actionsLayout={alertData.actionsLayout}
			actionsAlign={alertData.actionsAlign}
			dismissLabel={alertData.dismissLabel}
			dismissButtonMode={alertData.dismissButtonMode}
			allowClickPropagation={alertData.allowClickPropagation}
		/>
	);
};
