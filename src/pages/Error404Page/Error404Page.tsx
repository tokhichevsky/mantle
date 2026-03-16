import { Icon56BlockOutline } from '@vkontakte/icons';
import { Placeholder } from '@vkontakte/vkui';
import { Layout } from '@components/Layout';
import { SCREEN_PATH } from '@constant/screenPath';
import { router } from '@/entries/options/router';
import { Button } from '@uikit/Button';
import { useTranslation } from 'react-i18next';
import s from './Error404Page.module.css';

export const Error404Page = () => {
	const { t } = useTranslation();

	return (
		<Layout title={t('error404Page.title')}>
			<Placeholder
				title="404"
				className={s.notFound}
				icon={<Icon56BlockOutline className={s.icon} />}
				action={<Button onClick={() => router.navigate(SCREEN_PATH.OPTIONS)}>{t('error404Page.backBtn')}</Button>}
			>
				{t('error404Page.text')}
			</Placeholder>
		</Layout>
	);
};
