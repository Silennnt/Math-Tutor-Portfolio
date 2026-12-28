import { useState } from "react";
import "katex/dist/katex.min.css";
import SubHeader from "./SubHeader";
import { useSubReveal } from "./useSubReveal";
import Tex from "../components/Tex";
import FitFormula from "../components/FitFormula";
import SpecialTriangles from "../components/SpecialTriangles";
import TrigTable from "../components/TrigTable";
import { WZORY } from "../data/wzory";
import { KARTA_WZOROW_CKE } from "../data/arkusze";
import { sectionHref } from "../utils/routes";
import "./subpages.css";

const ZAKLADKI = [
	{
		id: "karta",
		label: "Karta wzorów",
		opis: "Zakres oficjalnej karty CKE „Wybrane wzory matematyczne”, zapisany czytelnie i pogrupowany tematycznie. Wzory oznaczone literą R przydają się tylko na rozszerzeniu.",
	},
	{
		id: "podstawa",
		label: "Poza kartą: podstawa",
		opis: "Zależności, których nie ma na karcie, a pojawiają się w zadaniach z poziomu podstawowego. Warto je znać na pamięć.",
	},
	{
		id: "rozszerzenie",
		label: "Poza kartą: rozszerzenie",
		opis: "Fakty i schematy spoza karty, które na poziomie rozszerzonym oszczędzają mnóstwo czasu.",
	},
];

const Wzory = () => {
	const [tab, setTab] = useState("karta");
	const [tylkoPodstawa, setTylkoPodstawa] = useState(false);
	const zakladka = ZAKLADKI.find((z) => z.id === tab);

	const sekcje = WZORY[tab]
		.filter((s) => !(tab === "karta" && tylkoPodstawa && s.poziom === "R"))
		.map((s) => ({
			...s,
			items: tab === "karta" && tylkoPodstawa ? s.items.filter((it) => it.poziom !== "R") : s.items,
		}))
		.filter((s) => s.items.length > 0);

	useSubReveal();

	return (
		<main className="subpage">
			<SubHeader route="/wzory" tag="// Matura z matematyki" title="Wzory" accent="maturalne">
				Karta wzorów w czytelnej formie oraz najważniejsze zależności z podstawy i rozszerzenia,
				których na karcie CKE nie znajdziesz. Możesz je też wydrukować.
			</SubHeader>

			<section className="sub-section">
				<div className="sub-container">
					<div className="formula-toolbar">
						<div className="seg-buttons formula-tabs" role="tablist" aria-label="Zestaw wzorów">
							{ZAKLADKI.map((z) => (
								<button
									key={z.id}
									type="button"
									role="tab"
									aria-selected={tab === z.id}
									className={tab === z.id ? "active" : undefined}
									onClick={() => setTab(z.id)}
								>
									{z.label}
								</button>
							))}
						</div>
						<div className="formula-actions">
							{tab === "karta" && (
								<label className="switch">
									<input
										type="checkbox"
										checked={tylkoPodstawa}
										onChange={(e) => setTylkoPodstawa(e.target.checked)}
									/>
									<span className="switch-track" aria-hidden="true" />
									Tylko podstawa
								</label>
							)}
							<a className="pill pill-main" href={KARTA_WZOROW_CKE} target="_blank" rel="noopener noreferrer">
								<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
									<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
									<polyline points="14 2 14 8 20 8" />
								</svg>
								Oficjalna karta CKE (PDF)
							</a>
							<button type="button" className="pill" onClick={() => window.print()}>
								<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
									<polyline points="6 9 6 2 18 2 18 9" />
									<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
									<rect x="6" y="14" width="12" height="8" />
								</svg>
								Drukuj
							</button>
						</div>
					</div>

					<p className="formula-intro">{zakladka.opis}</p>
					<h2 className="print-title">DC Math · {zakladka.label}</h2>

					<div className="formula-grid" key={tab + tylkoPodstawa}>
						{sekcje.map((s, i) => (
							<article className="formula-card" key={s.title} style={{ "--i": i }}>
								<h3>
									{s.title}
									{s.poziom === "R" && <span className="badge-r" title="Poziom rozszerzony">R</span>}
								</h3>
								<ul>
									{s.items.map((it) => (
										<li key={it.tex || it.fig} className={it.poziom === "R" && s.poziom !== "R" ? "is-r" : undefined}>
											{it.fig === "trojkaty" ? (
												<SpecialTriangles />
											) : it.fig === "tabela-tryg" ? (
												<TrigTable />
											) : (
												<FitFormula>
													{it.tex.includes("\\qquad") ? (
														// kilka wzorów w jednej linii: na wąskim ekranie łamią się pod sobą
														<div className="formula-parts">
															{it.tex.split("\\qquad").map((part) => (
																<Tex key={part} tex={part.trim()} block />
															))}
														</div>
													) : (
														<Tex tex={it.tex} block />
													)}
												</FitFormula>
											)}
											{(it.note || (it.poziom === "R" && s.poziom !== "R")) && (
												<p className="formula-note">
													{it.poziom === "R" && s.poziom !== "R" && (
														<span className="badge-r" title="Poziom rozszerzony">R</span>
													)}
													{it.note}
												</p>
											)}
										</li>
									))}
								</ul>
							</article>
						))}
					</div>

					<div className="info-grid">
						<div className="info-card">
							<h3>Na egzaminie</h3>
							<p>
								Na maturze dostajesz oficjalną kartę CKE. To zestawienie pomaga ją poznać
								wcześniej, żeby na egzaminie nie tracić czasu na szukanie wzoru.
							</p>
							<a className="pill card-btn" href={KARTA_WZOROW_CKE} target="_blank" rel="noopener noreferrer">
								Oficjalna karta wzorów CKE
							</a>
						</div>
						<div className="info-card info-card--accent">
							<h3>Wzór to dopiero początek</h3>
							<p>
								Na lekcjach pokazuję, kiedy którego wzoru użyć i jak dojść do wyniku najkrótszą drogą.
							</p>
							<a className="pill pill-main card-btn" href={sectionHref("contact")} data-nav="">
								Umów lekcję
							</a>
						</div>
					</div>
				</div>
			</section>
		</main>
	);
};

export default Wzory;
