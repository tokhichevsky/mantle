import { ButtonGroup, Caption, classNames, Paragraph } from "@vkontakte/vkui";
import { type ChangeEvent, useCallback } from "react";
import type { RequestRuleGroup } from "../../models/RequestRuleGroup";
import { ruleService } from "../../services/RuleService";
import { SwitchWithLabel } from "../SwitchWithLabel";
import s from "./SimpleRuleGroupCell.module.css";

export type SimpleRuleGroupCellProps = {
	className?: string;
	data: RequestRuleGroup;
};

export const SimpleRuleGroupCell = (props: SimpleRuleGroupCellProps) => {
	const { className, data } = props;

	const enabledRuleListChangeHandler = useCallback(
		(event: ChangeEvent<HTMLInputElement>) => {
			const enabled = event.target.checked;

			ruleService.updateRuleGroup(data.id, (prevRules) => ({
				...prevRules,
				enabled,
			}));
		},
		[data.id],
	);

	return (
		<div className={classNames(className, s.root)}>
			<div className={s.titleContainer}>
				<Paragraph weight="1" className={s.title}>
					{data.name}
				</Paragraph>
				{data.description && (
					<Caption className={s.description}>{data.description}</Caption>
				)}
			</div>
			<ButtonGroup className={s.actions}>
				<SwitchWithLabel
					size="s"
					checked={data.enabled}
					onChange={enabledRuleListChangeHandler}
				/>
			</ButtonGroup>
		</div>
	);
};
