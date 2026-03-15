import { AppRoot } from '@vkontakte/vkui';
import { RouterProvider } from 'react-router';
import { AlertController } from '../../components/AlertController';
import { SnackbarController } from '../../components/SnackbarController';
import { router } from './router';

export const App = () => {
	return (
		<AppRoot mode="partial">
			<RouterProvider router={router} />
			<SnackbarController />
			<AlertController />
		</AppRoot>
	);
};
