import { createHashRouter, type RouteObject } from 'react-router';
import { SCREEN_PATH } from '../../constant/screenPath';
import { Error404Page } from '../../pages/Error404Page';
import { RuleGroupPage } from '../../pages/RuleGroupPage';
import { OptionsPage } from '../../pages/OptionsPage';

const routes: RouteObject[] = [
	{
		index: true,
		path: SCREEN_PATH.OPTIONS,
		element: <OptionsPage />,
	},
	{
		path: SCREEN_PATH.RULE,
		element: <RuleGroupPage />,
	},
	{
		path: SCREEN_PATH.ERROR_404,
		element: <Error404Page />,
	},
	{
		path: '*',
		element: <Error404Page />,
	},
];

export const router = createHashRouter(routes);
