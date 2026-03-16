import { initI18n } from '@initializers/initI18n';
import { AdaptivityProvider, SizeType } from '@vkontakte/vkui';
import { createRoot } from 'react-dom/client';
import { initStorageListeners } from '@initializers/initStorageListeners';
import { initStores } from '@initializers/initStores';
import { Popup } from './Popup';
import '@vkontakte/vkui/dist/vkui.css';
import './styles.css';
import '../../styles/tokens.css';

Promise.all([initStores(), initStorageListeners(), initI18n()]).then(() => {
	const root = createRoot(document.getElementById('root') as HTMLElement);

	root.render(
		<AdaptivityProvider sizeY={SizeType.REGULAR} sizeX={SizeType.REGULAR} hasPointer={false}>
			<Popup />
		</AdaptivityProvider>,
	);
});
