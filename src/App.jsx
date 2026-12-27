import { lazy, Suspense, useEffect, useState } from "react";
import BottomNav from "./components/BottomNav";
import Home from "./pages/Home";
import { PAGES, SITE } from "./data/seo";
import { HASH_MODE, readRoute } from "./utils/routes";
import "./index.css";

const Arkusze = lazy(() => import("./pages/Arkusze"));
const Wzory = lazy(() => import("./pages/Wzory"));

function App({ initialRoute }) {
	const [route, setRoute] = useState(() => initialRoute ?? readRoute());

	// nawigacja: przechwytujemy kliknięcia w linki z atrybutem data-nav
	useEffect(() => {
		const sync = () => {
			delete document.getElementById("root").dataset.gotowy;
			setRoute(readRoute());
		};
		const onClick = (e) => {
			const a = e.target.closest("a[data-nav]");
			if (!a || HASH_MODE || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
			e.preventDefault();
			const url = a.getAttribute("href");
			if (url !== window.location.pathname + window.location.hash) {
				window.history.pushState(null, "", url);
			}
			sync();
			if (!url.includes("#")) window.scrollTo(0, 0);
		};
		window.addEventListener("popstate", sync);
		window.addEventListener("hashchange", sync);
		document.addEventListener("click", onClick);
		return () => {
			window.removeEventListener("popstate", sync);
			window.removeEventListener("hashchange", sync);
			document.removeEventListener("click", onClick);
		};
	}, []);

	// tytuł karty, przewinięcie na górę i do sekcji po powrocie na stronę główną
	useEffect(() => {
		const { title, description } = PAGES[route];
		document.title = title;
		document.querySelector('meta[name="description"]')?.setAttribute("content", description);
		document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE + route);
		const { hash } = window.location;
		if (route === "/" && hash && !hash.startsWith("#/")) {
			requestAnimationFrame(() => {
				document.getElementById(hash.slice(1))?.scrollIntoView();
			});
		} else if (route !== "/" || hash === "#/") {
			window.scrollTo(0, 0);
		}
	}, [route]);

	return (
		<div>
			{route === "/" && <Home />}
			<Suspense fallback={<div className="page-loading" />}>
				{route === "/arkusze" && <Arkusze />}
				{route === "/wzory" && <Wzory />}
			</Suspense>
			<BottomNav route={route} />
		</div>
	);
}

export default App;
