import { useMemo, useState } from "react";
import SubHeader from "./SubHeader";
import { ReviewBanner } from "../components/ReviewPromo";
import { useSubReveal } from "./useSubReveal";
import { ARKUSZE, ARCHIWUM, CKE_PAGES, PROBNE, CKE_MATERIALY, CKE_MATERIALY_F2015 } from "../data/arkusze";
import { routeHref, sectionHref } from "../utils/routes";
import "./subpages.css";

const POZIOMY = [
	{ id: "all", label: "Oba poziomy" },
	{ id: "podstawowy", label: "Podstawa" },
	{ id: "rozszerzony", label: "Rozszerzenie" },
];

const RODZAJE = [
	{ id: "all", label: "Wszystkie" },
	{ id: "matura", label: "Matury" },
	{ id: "probne", label: "Próbne" },
];

const FORMULY = [
	{ id: "all", label: "Wszystkie" },
	{ id: "2023", label: "Formuła 2023" },
	{ id: "2015", label: "Formuła 2015" },
];

const LATA = [...new Set(ARKUSZE.map((a) => a.rok))];

// 1 arkusz, 2–4 arkusze (też 22–24, 32–34…), poza tym arkuszy
const odmianaArkuszy = (n) => {
	if (n === 1) return "arkusz";
	const [d, dd] = [n % 10, n % 100];
	return d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14) ? "arkusze" : "arkuszy";
};

const PdfIcon = () => (
	<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
		<polyline points="14 2 14 8 20 8" />
	</svg>
);

const CheckIcon = () => (
	<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<polyline points="20 6 9 17 4 12" />
	</svg>
);

const ExtIcon = () => (
	<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
		<polyline points="15 3 21 3 21 9" />
		<line x1="10" y1="14" x2="21" y2="3" />
	</svg>
);

const ExamRow = ({ a }) => (
	<li className="exam-row">
		<div className="exam-info">
			<span className={`level-dot level-${a.poziom}`} aria-hidden="true" />
			<div>
				<strong>Poziom {a.poziom}</strong>
				<span className="exam-code">{a.kod}</span>
			</div>
		</div>
		<div className="exam-actions">
			<a className="pill pill-main" href={a.arkusz} target="_blank" rel="noopener noreferrer">
				<PdfIcon /> Arkusz
			</a>
			{a.zasady ? (
				<a className="pill" href={a.zasady} target="_blank" rel="noopener noreferrer">
					<CheckIcon /> Zasady oceniania
				</a>
			) : (
				<a className="pill pill-muted" href={CKE_PAGES.f2015} target="_blank" rel="noopener noreferrer">
					<CheckIcon /> Zasady na stronie CKE
				</a>
			)}
		</div>
	</li>
);

const Segmented = ({ label, options, value, onChange }) => (
	<div className="seg" role="group" aria-label={label}>
		<span className="seg-label">{label}</span>
		<div className="seg-buttons">
			{options.map((o) => (
				<button
					key={o.id}
					type="button"
					className={value === o.id ? "active" : undefined}
					aria-pressed={value === o.id}
					onClick={() => onChange(o.id)}
				>
					{o.label}
				</button>
			))}
		</div>
	</div>
);

const Arkusze = () => {
	const [poziom, setPoziom] = useState("all");
	const [formula, setFormula] = useState("all");
	const [rok, setRok] = useState("all");
	const [rodzaj, setRodzaj] = useState("all");

	const grupy = useMemo(() => {
		const lista = ARKUSZE.filter(
			(a) =>
				(poziom === "all" || a.poziom === poziom) &&
				(formula === "all" || a.formula === formula) &&
				(rok === "all" || a.rok === Number(rok)),
		);
		const map = new Map();
		lista.forEach((a) => {
			const klucz = `${a.rok}-${a.formula}`;
			if (!map.has(klucz)) map.set(klucz, []);
			map.get(klucz).push(a);
		});
		return rodzaj === "probne" ? [] : [...map.entries()];
	}, [poziom, formula, rok, rodzaj]);

	const probne = useMemo(() => {
		if (rodzaj === "matura" || rok !== "all") return [];
		return PROBNE.filter((p) => formula === "all" || p.formula === formula).map((p) => ({
			...p,
			arkusze: p.arkusze.filter((a) => poziom === "all" || a.poziom === poziom),
		})).filter((p) => p.arkusze.length > 0);
	}, [poziom, formula, rok, rodzaj]);

	const liczba =
		grupy.reduce((n, [, l]) => n + l.length, 0) + probne.reduce((n, p) => n + p.arkusze.length, 0);
	const pokazArchiwum = rodzaj !== "probne" && formula !== "2023" && rok === "all";

	const reset = () => {
		setPoziom("all");
		setFormula("all");
		setRok("all");
		setRodzaj("all");
	};

	useSubReveal();

	return (
		<main className="subpage">
			<SubHeader route="/arkusze" tag="// Matura z matematyki" title="Arkusze" accent="CKE">
				Majowe matury z matematyki w obu formułach i arkusze próbne CKE w jednym miejscu: poziom podstawowy
				i rozszerzony, razem z oficjalnymi zasadami oceniania. Pliki otwierają się prosto
				z serwera CKE.
			</SubHeader>

			<section className="sub-section">
				<div className="sub-container">
					<ReviewBanner />
					<div className="filters">
						<Segmented label="Rodzaj" options={RODZAJE} value={rodzaj} onChange={setRodzaj} />
						<Segmented label="Poziom" options={POZIOMY} value={poziom} onChange={setPoziom} />
						<Segmented label="Formuła" options={FORMULY} value={formula} onChange={setFormula} />
						<label className="seg">
							<span className="seg-label">Rok</span>
							<select className="year-select" value={rok} onChange={(e) => setRok(e.target.value)}>
								<option value="all">Wszystkie lata</option>
								{LATA.map((y) => (
									<option key={y} value={y}>
										{y}
									</option>
								))}
							</select>
						</label>
					</div>

					<p className="result-count" aria-live="polite">
						{liczba > 0 ? (
							<>
								Pokazuję <strong>{liczba}</strong> {odmianaArkuszy(liczba)}
							</>
						) : (
							<>
								Brak arkuszy dla tych filtrów.{" "}
								<button type="button" className="link-btn" onClick={reset}>
									Wyczyść filtry
								</button>
							</>
						)}
					</p>

					{/* nowy klucz po zmianie filtrów: karty wchodzą płynnie od nowa */}
					<div className="results" key={`${rodzaj}-${poziom}-${formula}-${rok}`}>
						<div className="years">
							{grupy.map(([klucz, lista], i) => (
								<article className="year-card" key={klucz} style={{ "--i": i }}>
									<div className="year-head">
										<h2>{lista[0].rok}</h2>
										<span className="year-meta">Formuła {lista[0].formula} · maj</span>
										<a className="year-link" href={lista[0].strona} target="_blank" rel="noopener noreferrer">
											Strona CKE <ExtIcon />
										</a>
									</div>
									<ul className="exam-list">
										{lista.map((a) => (
											<ExamRow a={a} key={a.kod} />
										))}
									</ul>
								</article>
							))}
						</div>

						{probne.length > 0 && (
							<div className="probne">
								<div className="probne-head">
									<h2>Arkusze próbne i pokazowe CKE</h2>
									<p>
										Próbne matury, testy diagnostyczne i arkusze pokazowe, które CKE publikowała przed
										maturą, w nowej i starej formule.
									</p>
								</div>
								<div className="years">
									{probne.map((p, i) => (
										<article className="year-card" key={p.id} style={{ "--i": i }}>
											<div className="year-head">
												<h2>{p.nazwa}</h2>
												<span className="year-meta">
													{p.typ} · formuła {p.formula}
												</span>
												<a className="year-link" href={p.formula === "2015" ? CKE_MATERIALY_F2015 : CKE_MATERIALY} target="_blank" rel="noopener noreferrer">
													Strona CKE <ExtIcon />
												</a>
											</div>
											<ul className="exam-list">
												{p.arkusze.map((a) => (
													<ExamRow a={a} key={a.kod} />
												))}
											</ul>
										</article>
									))}
								</div>
							</div>
						)}
					</div>

					{pokazArchiwum && (
						<div className="archive">
							<h3>Starsze roczniki</h3>
							<p>
								Arkusze z lat {ARCHIWUM[ARCHIWUM.length - 1]}–{ARCHIWUM[0]} (formuła 2015) CKE udostępnia na
								stronach archiwalnych:
							</p>
							<div className="archive-links">
								{ARCHIWUM.map((y) => (
									<a key={y} className="pill" href={CKE_PAGES.yearF2015(y)} target="_blank" rel="noopener noreferrer">
										{y} <ExtIcon />
									</a>
								))}
							</div>
						</div>
					)}

					<div className="info-grid">
						<div className="info-card">
							<h3>Skąd są te pliki?</h3>
							<p>
								Każdy link prowadzi do oficjalnego pliku PDF Centralnej Komisji Egzaminacyjnej
								(cke.gov.pl lub egzaminy.gov.pl). Nie trzymamy kopii, więc zawsze otwierasz
								aktualną wersję.
							</p>
							<a className="pill card-btn" href={CKE_PAGES.f2023} target="_blank" rel="noopener noreferrer">
								Matura 2023+ na stronie CKE
							</a>
						</div>
						<div className="info-card">
							<h3>Potrzebujesz wzorów?</h3>
							<p>
								Zebrałem wzory z karty CKE w czytelnej formie, a do tego zależności spoza karty,
								które często skracają rozwiązanie.
							</p>
							<a className="pill card-btn" href={routeHref("/wzory")} data-nav="">
								Przejdź do wzorów
							</a>
						</div>
						<div className="info-card info-card--accent">
							<h3>Arkusz za trudny?</h3>
							<p>
								Na zajęciach rozwiązujemy arkusze CKE krok po kroku na tablicy DC Math, a każda
								lekcja zostaje zapisana do powtórki.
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

export default Arkusze;
