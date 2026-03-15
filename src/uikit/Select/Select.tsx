import { Select as VKUISelect, type SelectProps as VKUISelectProps } from '@vkontakte/vkui';
import { useMemo } from 'react';

type SelectProps = VKUISelectProps;

export const Select = (props: SelectProps) => {
	const { before: _before, options, value, ...restProps } = props;

	const before = useMemo(() => {
		if (_before) {
			return before;
		}

		const option = options.find((option) => option.value === value);

		return option?.before;
	}, [_before, options, value]);

	return <VKUISelect {...restProps} before={before} options={options} value={value} />;
};
