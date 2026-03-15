import { cloneElement, type ReactElement, type ReactNode, useMemo } from 'react';

type SwitchCaseFragmentProps<T> = {
	value: T;
	children: ReactNode | ((value: T) => ReactNode);
};

const SwitchCaseFragment = <T,>(props: SwitchCaseFragmentProps<T>) => {
	const { value, children } = props;

	if (typeof children === 'function') {
		return children(value);
	}

	return children;
};

SwitchCaseFragment.displayName = 'SwitchCaseFragment';

type SwitchDefaultFragmentProps<T> = {
	_value?: T;
	children: ReactNode | ((value: T) => ReactNode);
};

const SwitchDefaultFragment = <T,>(props: SwitchDefaultFragmentProps<T>) => {
	const { _value: value, children } = props;

	if (typeof children === 'function') {
		return children(value as T);
	}

	return children;
};

SwitchDefaultFragment.displayName = 'SwitchDefaultFragment';

type SwitchFragmentProps<T> = {
	value: T;
	children: ReactElement<SwitchCaseFragmentProps<T> | SwitchDefaultFragmentProps<T>>[];
};

export const SwitchFragment = <T,>(props: SwitchFragmentProps<T>) => {
	const { value, children } = props;

	const defaultChild = useMemo(() => {
		const child = children.find((child) => {
			if (!(typeof child.type !== 'string' && 'displayName' in child.type)) {
				return false;
			}

			return child.type.displayName === SwitchDefaultFragment.displayName;
		});

		if (!child) {
			return;
		}

		return cloneElement(child, { _value: value });
	}, [children, value]);

	const foundNode = useMemo(() => {
		return children.find((child) => {
			if (!('value' in child.props)) {
				return false;
			}

			if (!(typeof child.type !== 'string' && 'displayName' in child.type)) {
				return false;
			}

			return child.type.displayName === SwitchCaseFragment.displayName && child.props.value === value;
		});
	}, [children, value]);

	return foundNode ?? defaultChild;
};

SwitchFragment.Case = SwitchCaseFragment;
SwitchFragment.Default = SwitchDefaultFragment;
