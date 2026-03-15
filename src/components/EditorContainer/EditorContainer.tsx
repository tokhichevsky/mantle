import { classNames } from '@vkontakte/vkui';
import type { PropsWithChildren, ReactNode } from 'react';
import s from './EditorContainer.module.css';

type EditorContainerProps = PropsWithChildren<{
	className?: string;
	title?: ReactNode;
}>;

export const EditorContainer = (props: EditorContainerProps) => {
	const { className, children, title } = props;

	return (
		<div className={classNames(className, s.root)}>
			{!!title && <div className={s.title}>{title}</div>}
			<div className={s.content}>{children}</div>
		</div>
	);
};
