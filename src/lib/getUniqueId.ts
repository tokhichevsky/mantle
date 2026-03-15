let currentId = Date.now();

export const getUniqueId = () => {
	return (currentId++).toString(32);
};
