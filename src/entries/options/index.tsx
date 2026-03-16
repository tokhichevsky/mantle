import { initI18n } from '@initializers/initI18n';
import { AdaptivityProvider, ConfigProvider, SizeType } from '@vkontakte/vkui';
import { createRoot } from 'react-dom/client';
import { initStorageListeners } from '@initializers/initStorageListeners';
import { initStores } from '@initializers/initStores';
import { App } from './App';
import '@vkontakte/vkui/dist/vkui.css';
import './styles.css';
import '../../styles/tokens.css';

Promise.all([initStores(), initStorageListeners(), initI18n()]).then(() => {
	const root = createRoot(document.getElementById('root') as HTMLElement);

	root.render(
		<ConfigProvider>
			<AdaptivityProvider sizeY={SizeType.REGULAR}>
				<App />
			</AdaptivityProvider>
		</ConfigProvider>,
	);
});
