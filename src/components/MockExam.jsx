import "./MockExam.css";

const STEPS = [
  {
    num: "01 — ARKUSZ",
    title: "Arkusz według wymagań CKE",
    text: "Zadania dobrane do aktualnej formuły matury, na poziomie podstawowym lub rozszerzonym.",
    tags: ["Aktualna formuła matury", "Podstawa i rozszerzenie"],
  },
  {
    num: "02 — CZAS",
    title: "Pełny czas egzaminu",
    text: "Pracujesz z zegarem, tak jak na sali. Uczysz się rozkładać czas na zadania.",
    tags: ["Limit czasu", "Warunki egzaminacyjne"],
  },
  {
    num: "03 — OCENA",
    title: "Sprawdzenie według klucza",
    text: "Każde zadanie oceniam według zasad oceniania CKE, łącznie z punktami częściowymi.",
    tags: ["Zasady oceniania CKE", "Punkty częściowe"],
  },
  {
    num: "04 — PLAN",
    title: "Omówienie i plan",
    text: "Omawiamy błędy i ustalamy, nad czym pracujemy do matury.",
    tags: ["Analiza błędów", "Plan do matury"],
  },
];

const MockExam = () => (
  <section id="mock-exam">
    <div className="grid-bg"></div>
    <div className="container">
      <div className="section-header">
        <span className="tag">// Próbna matura</span>
        <h2>
          Sprawdź się
          <br />
          <span className="gradient-text">przed egzaminem</span>
        </h2>
        <p className="mock-lead">
          Próbna matura wygląda jak prawdziwa. Rozwiązujesz ją na mojej tablicy
          albo na kartce, a wynik zostaje w Twoim panelu ucznia.
        </p>
      </div>

      <div className="process-steps mock-steps">
        <div className="process-line">
          <div className="process-line-fill mock-line-fill"></div>
        </div>

        {STEPS.map((s) => (
          <div className="step-item" key={s.num}>
            <div className="step-dot">
              <div className="step-dot-inner"></div>
            </div>
            <div className="step-card">
              <span className="step-num">// {s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <div className="step-tags">
                {s.tags.map((t, i) => (
                  <span key={t} className={`step-tag ${i % 2 ? "violet" : ""}`}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <figure className="mock-board">
        <a
          className="mock-board-link"
          href="/tablica-probna-matura.webp"
          target="_blank"
          rel="noopener"
          aria-label="Otwórz zrzut tablicy w pełnym rozmiarze"
        >
          <img
            src="/tablica-probna-matura.webp"
            alt="Tablica DC Math: zadanie 2 z próbnej matury rozszerzonej (granica przy x dążącym do −3 z prawej) i rozwiązanie krok po kroku: rozkład licznika i mianownika, skrócenie przez x + 3, wynik +∞"
            width="1600"
            height="983"
            loading="lazy"
            decoding="async"
          />
        </a>
        <figcaption>
          Zadanie 2 z mojej próbnej matury rozszerzonej (arkusz do pobrania
          wyżej), rozwiązane krok po kroku na tablicy DC Math.{" "}
          <span className="mock-zoom-hint">
            Dotknij zdjęcia, aby je powiększyć.
          </span>
        </figcaption>
      </figure>

      <div className="mock-note">
        <h3>Wszystko na tablicy DC Math</h3>
        <p>
          Lekcje i próbne matury zapisują się w panelu ucznia. Możesz do nich
          wrócić w każdej chwili.
        </p>
        <a href="#contact" className="btn btn-primary">
          Zapisz się na próbną maturę
        </a>
      </div>
    </div>
  </section>
);

export default MockExam;
