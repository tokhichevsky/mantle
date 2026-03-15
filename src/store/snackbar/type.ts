import type { ReactNode } from "react";

export type SnackbarStoreState = { list: SnackbarData[] };

type SnackbarPlacement =
	| "top-start"
	| "top"
	| "top-end"
	| "bottom-start"
	| "bottom"
	| "bottom-end";

export type SnackbarData = {
	id: number;
	placement?: SnackbarPlacement;
	action?: React.ReactNode;
	onActionClick?: (event: React.MouseEvent) => void;
	duration?: number;
	before?: ReactNode;
	after?: ReactNode;
	message?: ReactNode;
	onClose: () => void;
};
