import { AdaptivityProvider, classNames, SizeType, Switch, type SwitchProps, Text, Tooltip } from '@vkontakte/vkui';
import type { ReactNode } from 'react';
import s from './SwitchWithLabel.module.css';

type SwitchWithLabelProps = Omit<SwitchProps, 'size' | 'label'> & {
	label?: ReactNode;
	labelOn?: ReactNode;
	labelOff?: ReactNode;
	size?: 's' | 'l';
	tooltipOn?: ReactNode;
	tooltipOff?: ReactNode;
};

export const SwitchWithLabel = (props: SwitchWithLabelProps) => {
	const { label, size = 'l', labelOff, labelOn, className, tooltipOff, tooltipOn, ...restProps } = props;

	const hasLabel = !!label || !!(labelOff && !!labelOn);

	return (
		<div className={classNames(className, s.root)}>
			<AdaptivityProvider sizeY={size === 's' ? SizeType.COMPACT : SizeType.REGULAR}>
				{!!tooltipOn || !!tooltipOff ? (
					<Tooltip description={restProps.checked ? tooltipOn : tooltipOff} placement="bottom">
						<Switch {...restProps} />
					</Tooltip>
				) : (
					<Switch {...restProps} />
				)}

				{hasLabel && <Text>{label ?? (restProps.checked ? labelOn : labelOff)}</Text>}
			</AdaptivityProvider>
		</div>
	);
};
