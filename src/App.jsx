import BottomNav from "./components/BottomNav";
import Hero from "./components/Hero";
import About from "./components/About";
import Offer from "./components/Offer";
import Materials from "./components/Materials";
import MockExam from "./components/MockExam";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import { useScrollAnimations } from "./utils/useScrollAnimations";
import "./index.css";

function App() {
	useScrollAnimations();
	return (
		<div>
			<Hero />
			<About />
			<Offer />
			<Materials />
			<MockExam />
			<Pricing />
			<Contact />
			<BottomNav />
		</div>
	);
}

export default App;
