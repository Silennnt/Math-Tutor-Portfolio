// Wejście tylko do budowania: renderuje podstronę do gotowego HTML-a (scripts/prerender.mjs).
/* eslint-disable react-refresh/only-export-components */
import { StrictMode } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import App from "./App.jsx";

export { SITE, PAGES, daneStrukturalne, graf, okruszki } from "./data/seo";

export const render = async (route) => {
	const { prelude } = await prerenderToNodeStream(
		<StrictMode>
			<App initialRoute={route} />
		</StrictMode>,
		{ progressiveChunkSize: Infinity, onError: (e) => { throw e; } },
	);
	let html = "";
	for await (const chunk of prelude) html += chunk;
	return html;
};
