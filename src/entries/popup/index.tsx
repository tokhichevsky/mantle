import { AdaptivityProvider, SizeType } from '@vkontakte/vkui';
import { createRoot } from 'react-dom/client';
import { initStorageListeners } from '../../initializers/initStorageListeners';
import { initStores } from '../../initializers/initStores';
import { Popup } from './Popup';
import '@vkontakte/vkui/dist/vkui.css';
import './styles.css';

Promise.all([initStores(), initStorageListeners()]).then(() => {
	const root = createRoot(document.getElementById('root') as HTMLElement);

	root.render(
		<AdaptivityProvider sizeY={SizeType.REGULAR} sizeX={SizeType.REGULAR} hasPointer={false}>
			<Popup />
		</AdaptivityProvider>,
	);
});
