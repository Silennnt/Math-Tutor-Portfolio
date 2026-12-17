import { memo } from "react";
import katex from "katex";

// Renderuje wzór LaTeX do HTML (KaTeX) jeszcze przed wyświetleniem, bez skryptów na stronie.
const Tex = ({ tex, block = false }) => {
	const html = katex.renderToString(tex, {
		displayMode: block,
		throwOnError: false,
		strict: "ignore",
		output: "html",
	});
	const Tag = block ? "div" : "span";
	return <Tag className="tex" dangerouslySetInnerHTML={{ __html: html }} />;
};

export default memo(Tex);
