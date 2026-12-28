import "./About.css";

const About = () => {
	return (
		<section id="about">
			<div className="grid-bg"></div>


			<div className="container">
				<div className="section-header">
					<span className="tag">// O mnie</span>
					<h2>
						Korepetycje
						<br />
						<span className="gradient-text">z głową</span>
					</h2>
				</div>

				<div className="about-card">
					<div className="about-large-image">
						<img src="/profile.webp" alt="Dawid Chrząszcz, korepetytor matematyki" width="800" height="1067" loading="lazy" decoding="async" />
					</div>

					<div className="about-header-text">
						<strong>Dawid Chrząszcz</strong>
						<span>Student Wydziału Matematyki Stosowanej</span>
					</div>

					<p className="about-desc">
						Studiuję Informatykę na Wydziale Matematyki Stosowanej Politechniki
						Śląskiej. Od ponad 3 lat z sukcesami przygotowuję uczniów do
						egzaminów dojrzałości. Moje podejście jest w pełni pragmatyczne -
						skupiam się na{" "}
						<strong style={{ color: "var(--text)" }}>
							realnych wymaganiach egzaminacyjnych
						</strong>{" "}
						i tzw. "pewniakach maturalnych". Teorię tłumaczę na zadaniach, żeby od
						razu było widać, do czego służy.
					</p>

					<p className="about-desc">
						Pracuję w oparciu o autorskie arkusze, ale równie chętnie
						dostosowuję się do bieżących materiałów ucznia i wymagań konkretnego
						nauczyciela w szkole. Dzięki temu, że sam stosunkowo niedawno
						przechodziłem przez system maturalny, doskonale rozumiem presję
						czasu i wiem, jak zoptymalizować naukę, by uczeń rozwiązywał zadania
						z pełnym{" "}
						<strong style={{ color: "var(--text)" }}>
							logicznym zrozumieniem
						</strong>
						, a nie tylko z pamięci.
					</p>

					<div className="stat-row">
						<div className="stat-item">
							<span className="stat-num">3+</span>
							<span className="stat-lbl">Lata Doświadczenia</span>
						</div>
						<div className="stat-item">
							<span className="stat-num">PŚ</span>
							<span className="stat-lbl">Matematyka Stosowana</span>
						</div>
						<div className="stat-item">
							<span className="stat-num">100%</span>
							<span className="stat-lbl">Skupienie na Celu</span>
						</div>
					</div>

					<div className="badge-row">
						<span className="badge badge-cyan">Logiczne myślenie</span>
						<span className="badge badge-violet">Matura rozszerzona</span>
						<span className="badge badge-pink">Pewniaki maturalne</span>
						<span className="badge badge-cyan">Politechnika Śląska</span>
						<span className="badge badge-violet">Pragmatyczne podejście</span>
					</div>
				</div>
			</div>
		</section>
	);
};

export default About;
