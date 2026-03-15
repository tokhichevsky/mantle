import { ModifyHeaderOperation } from "../models/ModifyHeaderInfo";

export const MODIFY_RESPONSE_HEADER_OPERATION_OPTIONS = [
	{
		label: "Добавить",
		value: ModifyHeaderOperation.APPEND,
		description: "Добавляет новую запись для указанного заголовка",
	},
	{
		label: "Изменить",
		value: ModifyHeaderOperation.SET,
		description:
			"Устанавливает новое значение для указанного заголовка, удаляя все существующие заголовки с тем же именем",
	},
	{
		label: "Удалить",
		value: ModifyHeaderOperation.REMOVE,
		description: "Удаляет все записи для указанного заголовка",
	},
];

export const MODIFY_REQUEST_HEADER_OPERATION_OPTIONS = [
	{
		label: "Изменить",
		value: ModifyHeaderOperation.SET,
		description:
			"Устанавливает новое значение для указанного заголовка, удаляя все существующие заголовки с тем же именем",
	},
	{
		label: "Удалить",
		value: ModifyHeaderOperation.REMOVE,
		description: "Удаляет все записи для указанного заголовка",
	},
];
