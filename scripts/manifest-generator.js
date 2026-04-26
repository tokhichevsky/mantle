import { writeFileSync } from 'fs';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const baseManifest = {
	name: 'Mantle',
	version: '2.1.1',
	description: 'Advanced URL redirection extension',
	permissions: ['storage', 'contextMenus', 'scripting', 'tabs', 'webNavigation'],
	icons: {
		16: 'icons/icon-16.png',
		32: 'icons/icon-32.png',
		48: 'icons/icon-48.png',
		128: 'icons/icon-128.png',
	},
	host_permissions: ['*://*/*'],
};

const chromeManifest = {
	...baseManifest,
	manifest_version: 3,
	background: {
		service_worker: 'background.js',
		type: 'module',
	},
	action: {
		default_popup: 'popup.html',
		default_title: 'Mantle',
	},
	web_accessible_resources: [
		{
			resources: ['assets/*.js', 'assets/*.css'],
			matches: ['<all_urls>'],
		},
	],
	permissions: [...baseManifest.permissions, 'declarativeNetRequest'],
	host_permissions: ['<all_urls>'],
	options_ui: {
		page: 'options.html',
		open_in_tab: true,
	},
};

const firefoxManifest = {
	...baseManifest,
	manifest_version: 2,
	background: {
		scripts: ['background.js'],
		persistent: true,
	},
	browser_action: {
		default_popup: 'popup.html',
		default_title: 'Mantle',
	},
	permissions: [...baseManifest.permissions, 'webRequest', 'webRequestBlocking', '<all_urls>'],
	options_ui: {
		page: 'options.html',
		open_in_tab: true,
	},
	applications: {
		gecko: {
			id: 'redirector@yourdomain.com',
			strict_min_version: '91.0',
		},
	},
};

function generateManifest(browser) {
	const distPath = resolve(__dirname, '../dist');

	// // Копируем иконки
	// const iconsDir = resolve(distPath, "icons");
	// if (!existsSync(iconsDir)) {
	// 	mkdirSync(iconsDir, { recursive: true });
	// }
	//
	// const sourceIcons = resolve(__dirname, "../public/icons");
	// if (existsSync(sourceIcons)) {
	// 	copyFileSync(
	// 		resolve(sourceIcons, "icon-16.png"),
	// 		resolve(iconsDir, "icon-16.png"),
	// 	);
	// 	copyFileSync(
	// 		resolve(sourceIcons, "icon-32.png"),
	// 		resolve(iconsDir, "icon-32.png"),
	// 	);
	// 	copyFileSync(
	// 		resolve(sourceIcons, "icon-48.png"),
	// 		resolve(iconsDir, "icon-48.png"),
	// 	);
	// 	copyFileSync(
	// 		resolve(sourceIcons, "icon-128.png"),
	// 		resolve(iconsDir, "icon-128.png"),
	// 	);
	// }

	// Генерируем manifest.json
	const manifest = browser === 'chrome' ? chromeManifest : firefoxManifest;
	writeFileSync(resolve(distPath, 'manifest.json'), JSON.stringify(manifest, null, 2));

	console.log(`✅ Manifest for ${browser} generated successfully!`);
}

const browser = process.argv[2];
if (browser && ['chrome', 'firefox'].includes(browser)) {
	generateManifest(browser);
} else {
	console.error('Please specify browser: chrome or firefox');
	process.exit(1);
}
