import { PanelHeader, ScreenSpinner } from '@vkontakte/vkui';
import { forwardRef, type PropsWithChildren, type ReactNode } from 'react';
import { SCREEN_PATH } from '../../constant/screenPath';
import { router } from '../../entries/options/router';
import { appSelectors, useAppStore } from '../../store/app';
import { Logo } from '../Logo';
import s from './Layout.module.css';

type LayoutProps = PropsWithChildren<{
	afterActions?: ReactNode;
	contentActions?: ReactNode;
	title: ReactNode;
	isLoading?: boolean;
}>;

export const Layout = forwardRef<HTMLDivElement, LayoutProps>((props: LayoutProps, ref) => {
	const { children, afterActions, contentActions, title, isLoading } = props;
	const isAppEnabled = useAppStore(appSelectors.getIsEnabled);

	return (
		<div className={s.root} ref={ref}>
			<PanelHeader
				className={s.header}
				before={
					<Logo
						className={s.headerLogo}
						mode={isAppEnabled ? 'accent' : 'primary'}
						width={32}
						height={32}
						onClick={() => router.navigate(SCREEN_PATH.OPTIONS)}
					/>
				}
				after={afterActions}
			>
				<div className={s.headerContent}>
					<span className={s.headerTitle}>{title}</span>
					{!!contentActions && <div className={s.headerContentActions}>{contentActions}</div>}
				</div>
			</PanelHeader>
			{isLoading && (
				<div className={s.spinnerContainer}>
					<ScreenSpinner />
				</div>
			)}
			<div className={s.content}>{children}</div>
		</div>
	);
});
