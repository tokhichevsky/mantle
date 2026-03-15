import { Icon56BlockOutline } from '@vkontakte/icons';
import { Placeholder } from '@vkontakte/vkui';
import { Layout } from '../../components/Layout';
import { SCREEN_PATH } from '../../constant/screenPath';
import { router } from '../../entries/options/router';
import { Button } from '../../uikit/Button/Button';
import s from './Error404Page.module.css';

export const Error404Page = () => {
	return (
		<Layout title="Настройки">
			<Placeholder
				title="404"
				className={s.notFound}
				icon={<Icon56BlockOutline className={s.icon} />}
				action={<Button onClick={() => router.navigate(SCREEN_PATH.OPTIONS)}>Вернуться на главную</Button>}
			>
				Страница не найдена
			</Placeholder>
		</Layout>
	);
};
