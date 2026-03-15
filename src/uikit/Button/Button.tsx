import { Button as VKUIButton, type ButtonProps as VKUIButtonProps, Tooltip } from '@vkontakte/vkui';
import { type ReactNode } from 'react';

type SelectProps = VKUIButtonProps & {
	tooltip?: ReactNode;
};

export const Button = (props: SelectProps) => {
	const { tooltip, ...restProps } = props;

	if (tooltip) {
		return (
			<Tooltip description={tooltip} placement="bottom">
				<VKUIButton {...restProps} />
			</Tooltip>
		);
	}

	return <VKUIButton {...restProps} />;
};
