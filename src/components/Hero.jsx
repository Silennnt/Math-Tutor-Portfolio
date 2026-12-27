import "./Hero.css";
import { routeHref } from "../utils/routes";
import { ReviewPill } from "./ReviewPromo";

const Hero = () => {
	return (
		<section id="hero">
			<div className="student-panel-wrapper">
				<a href={routeHref("/arkusze")} data-nav="" className="btn btn-sheets">
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
						<polyline points="14 2 14 8 20 8" />
					</svg>
					Arkusze CKE
				</a>
				<a
					href="https://tablica.dcmath.edu.pl/login"
					className="btn btn-student"
				>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
						<circle cx="12" cy="7" r="4"></circle>
					</svg>
					Panel ucznia
				</a>
			</div>
			<div className="grid-bg"></div>


			<div className="container hero-container">
				<div className="rp-top-slot">
					<ReviewPill where="top" />
				</div>
				<div className="hero-wrapper">
					<div className="hero-text-side">
						<ReviewPill />
						<div className="hero-eyebrow">
							<div className="hero-dot"></div>
							<span className="eyebrow-content">
								Korepetycje z matematyki <span className="mobile-hide">·{" "}</span>
								<br className="mobile-break" />
								Radzionków & Online
							</span>
						</div>

						<h1 className="hero-h1">
							Wiedza
							<br />
							<span className="line2">
								Praktyka
								<br />
								Sukces
							</span>
						</h1>

						<p className="hero-sub">
							Matematyka to nie schematy do zapamiętania — to język myślenia.
							Wspólnie nauczymy Cię widzieć strukturę problemu i rozwiązywać go
							samodzielnie, z pełnym zrozumieniem.
						</p>

						<div className="hero-ctas">
							<a href="#contact" className="btn btn-primary">
								<svg
									width="16"
									height="16"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								>
									<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.63 3.36 2 2 0 0 1 3.62 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.81-.81a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
								</svg>
								Umów się na lekcję
							</a>
							<a href="#offer" className="btn btn-ghost">
								Zobacz ofertę →
							</a>
						</div>
					</div>

					<div className="hero-image-side">
						<div className="interactive-board-preview">
							<div className="board-header">
								<div className="board-dots">
									<span className="dot-red"></span>
									<span className="dot-yellow"></span>
									<span className="dot-green"></span>
								</div>
								<div className="board-title">dcmath_tablica_robocza.draw</div>
							</div>
							<div className="board-body">
								<div className="board-grid-inner"></div>

								<div className="board-math-content">
									<div className="math-equation">
										sin<sup>2</sup>x + cos<sup>2</sup>x ={" "}
										<span style={{ color: "var(--cyan)" }}>1</span>
									</div>

									<svg className="draw-path" viewBox="0 0 200 100" fill="none">
										<path
											d="M10,50 Q40,10 90,40 T180,30"
											stroke="var(--violet)"
											strokeWidth="4"
											strokeLinecap="round"
											strokeDasharray="300"
											strokeDashoffset="300"
										>
											<animate
												attributeName="stroke-dashoffset"
												values="300;0"
												dur="3s"
												fill="freeze"
												repeatCount="indefinite"
											/>
										</path>
									</svg>
								</div>

								<div className="board-cursor">
									<svg
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
										stroke="var(--bg)"
										strokeWidth="2"
									>
										<path
											d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"
											fill="#f1ede3"
											stroke="#f1ede3"
										/>
									</svg>
									<div className="cursor-label">Dawid</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="scroll-indicator">
				<div className="scroll-mouse">
					<div className="scroll-mouse-dot"></div>
				</div>
				<span>Przewiń</span>
			</div>
		</section>
	);
};

export default Hero;
