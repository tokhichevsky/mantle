export enum ModifyHeaderOperation {
	/** Adds a new entry for the specified header. This operation is not supported for request headers. */
	APPEND = "append",
	/** Sets a new value for the specified header, removing any existing headers with the same name. */
	SET = "set",
	/** Removes all entries for the specified header. */
	REMOVE = "remove",
}

export type ModifyHeaderInfo = {
	id: string;

	header: string;
	/** The operation to be performed on a header. */
	operation: ModifyHeaderOperation;
	/** The new value for the header. Must be specified for `append` and `set` operations. */
	value?: string | undefined;
};
