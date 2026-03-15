import * as React from "react";

export type AlertStoreState = { data: AlertData | null };

type AlertActionMode = "cancel" | "destructive" | "default";

type AlertAction = {
	title: string;
	action?: (args?: { close?: VoidFunction }) => void;
	autoCloseDisabled?: boolean;
	mode: AlertActionMode;
};

export type AlertData = {
	actionsLayout?: "vertical" | "horizontal";
	actionsAlign?: "left" | "center" | "right";
	actions: AlertAction[];
	title?: React.ReactNode;
	description?: React.ReactNode;
	onClose: VoidFunction;
	dismissLabel?: string;
	dismissButtonMode?: "inside" | "outside" | "none";
	allowClickPropagation?: boolean;
};
