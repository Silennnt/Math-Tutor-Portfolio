// Zgoda na statystyki. Google Analytics ładuje się dopiero po kliknięciu „Zgadzam się”.
// Ten sam plik działa na stronie głównej, w omówieniach i w polityce prywatności.
(() => {
	const GA = "G-1BC6CN39Q6";
	const KEY = "dcmath-zgoda-statystyki";

	const read = () => {
		try {
			return localStorage.getItem(KEY);
		} catch {
			return null;
		}
	};
	const save = (v) => {
		try {
			localStorage.setItem(KEY, v);
		} catch {
			/* tryb prywatny: pytamy ponownie przy następnej wizycie */
		}
	};

	let started = false;
	const start = () => {
		window[`ga-disable-${GA}`] = false;
		if (started) return;
		started = true;
		window.dataLayer = window.dataLayer || [];
		window.gtag = function () {
			window.dataLayer.push(arguments);
		};
		window.gtag("js", new Date());
		window.gtag("config", GA);
		const s = document.createElement("script");
		s.async = true;
		s.src = `https://www.googletagmanager.com/gtag/js?id=${GA}`;
		document.head.append(s);
	};

	const stop = () => {
		window[`ga-disable-${GA}`] = true;
		const host = location.hostname;
		const domains = ["", host, `.${host}`, `.${host.split(".").slice(-3).join(".")}`];
		document.cookie.split(";").forEach((c) => {
			const name = c.split("=")[0].trim();
			if (!/^_ga/.test(name)) return;
			domains.forEach((d) => {
				document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
			});
		});
	};

	const CSS = `
.zgoda{position:fixed;left:50%;bottom:112px;transform:translateX(-50%);z-index:1001;box-sizing:border-box;width:min(560px,calc(100vw - 24px));display:flex;align-items:center;gap:14px;padding:12px 14px;border:1px solid #2c3a58;border-radius:16px;background:#111a2b;color:#e8ecf3;box-shadow:0 12px 40px rgba(0,0,0,.5);font:500 13px/1.45 Manrope,system-ui,sans-serif}
.zgoda p{margin:0;flex:1}
.zgoda a{color:#a9cbe6}
.zgoda div{display:flex;gap:8px}
.zgoda button{min-height:40px;padding:0 14px;border:1px solid #2c3a58;border-radius:10px;background:#17223a;color:#e8ecf3;font:700 13px Manrope,system-ui,sans-serif;white-space:nowrap;cursor:pointer}
.zgoda button:hover{border-color:#a4afc3}
.zgoda button:focus-visible{outline:2px solid #a9cbe6;outline-offset:2px}
@media(max-width:520px){.zgoda{bottom:96px;flex-direction:column;align-items:stretch;gap:8px;padding:10px 12px}.zgoda button{flex:1}}
@media(min-width:1200px){.zgoda{left:auto;right:24px;bottom:24px;transform:none;width:320px;flex-direction:column;align-items:stretch;gap:10px}.zgoda button{flex:1}}
@media print{.zgoda{display:none}}`;

	const ask = () => {
		if (document.querySelector(".zgoda")) return;
		if (!document.getElementById("zgoda-css")) {
			const st = document.createElement("style");
			st.id = "zgoda-css";
			st.textContent = CSS;
			document.head.append(st);
		}
		const box = document.createElement("section");
		box.className = "zgoda";
		box.setAttribute("aria-label", "Zgoda na statystyki");
		box.innerHTML =
			'<p>Czy mogę liczyć odwiedziny w Google Analytics? <a href="/prywatnosc/">Szczegóły</a></p>' +
			'<div><button type="button" data-v="nie">Nie zgadzam się</button><button type="button" data-v="tak">Zgadzam się</button></div>';
		box.addEventListener("click", (e) => {
			const v = e.target.dataset?.v;
			if (!v) return;
			save(v);
			box.remove();
			if (v === "tak") start();
			else stop();
		});
		document.body.append(box);
	};

	// przycisk „Zmień zgodę” w polityce prywatności
	document.addEventListener("click", (e) => {
		if (e.target.closest?.("[data-zmien-zgode]")) ask();
	});

	const choice = read();
	if (choice === "tak") start();
	else if (choice !== "nie") ask();
})();
