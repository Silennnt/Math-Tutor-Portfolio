// Wzory do matury z matematyki.
// "karta": zakres wzorów, które są na oficjalnej karcie CKE (zapisane od nowa, czytelnie).
// "podstawa" / "rozszerzenie": zależności, których na karcie nie ma, a często się przydają.
// poziom "R" oznacza wzór potrzebny tylko na poziomie rozszerzonym.

const t = String.raw;

export const WZORY = {
	karta: [
		{
			title: "Wartość bezwzględna",
			items: [
				{ tex: t`|x|=\begin{cases} x, & x\ge 0\\ -x, & x<0\end{cases}` },
				{ tex: t`|x-a|\le b \iff a-b\le x\le a+b`, note: "dla b ≥ 0; od matury 2025 tylko rozszerzenie", poziom: "R" },
				{ tex: t`|x-a|\ge b \iff x\le a-b \ \lor\ x\ge a+b`, note: "dla b ≥ 0; od matury 2025 tylko rozszerzenie", poziom: "R" },
				{ tex: t`|a+b|\le|a|+|b|`, poziom: "R" },
			],
		},
		{
			title: "Potęgi i pierwiastki",
			items: [
				{ tex: t`a^m\cdot a^n=a^{m+n}\qquad \dfrac{a^m}{a^n}=a^{m-n}` },
				{ tex: t`(a^m)^n=a^{m\cdot n}\qquad (ab)^n=a^n b^n` },
				{ tex: t`a^{-n}=\dfrac{1}{a^n}`, note: "a ≠ 0" },
				{ tex: t`a^{\frac{m}{n}}=\sqrt[n]{a^m}`, note: "a ≥ 0, n ≥ 2" },
				{ tex: t`\sqrt{a^2}=|a|` },
			],
		},
		{
			title: "Logarytmy",
			items: [
				{ tex: t`\log_a b=c \iff a^c=b`, note: "a > 0, a ≠ 1, b > 0" },
				{ tex: t`\log_a(xy)=\log_a x+\log_a y` },
				{ tex: t`\log_a\dfrac{x}{y}=\log_a x-\log_a y` },
				{ tex: t`\log_a x^r=r\log_a x` },
				{ tex: t`\log_a b=\dfrac{\log_c b}{\log_c a}`, note: "c > 0, c ≠ 1" , poziom: "R" },
				{ tex: t`\log_a b=\dfrac{1}{\log_b a}`, note: "b ≠ 1", poziom: "R" },
				{ tex: t`a^{\log_a b}=b` },
			],
		},
		{
			title: "Wzory skróconego mnożenia",
			items: [
				{ tex: t`(a\pm b)^2=a^2\pm 2ab+b^2` },
				{ tex: t`a^2-b^2=(a-b)(a+b)` },
				{ tex: t`(a\pm b)^3=a^3\pm 3a^2b+3ab^2\pm b^3` , poziom: "R" },
				{ tex: t`a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)` , poziom: "R" },
			],
		},
		{
			title: "Funkcja kwadratowa",
			items: [
				{ tex: t`f(x)=ax^2+bx+c,\quad a\ne 0\qquad \Delta=b^2-4ac` },
				{ tex: t`x_{1,2}=\dfrac{-b\mp\sqrt{\Delta}}{2a}`, note: "Δ > 0" },
				{ tex: t`x_0=-\dfrac{b}{2a}`, note: "Δ = 0" },
				{ tex: t`f(x)=a(x-p)^2+q\qquad p=-\dfrac{b}{2a}\qquad q=-\dfrac{\Delta}{4a}` },
				{ tex: t`f(x)=a(x-x_1)(x-x_2)`, note: "Δ ≥ 0" },
				{ tex: t`x_1+x_2=-\dfrac{b}{a}\qquad x_1\cdot x_2=\dfrac{c}{a}`, note: "wzory Viète’a" , poziom: "R" },
			],
		},
		{
			title: "Ciągi",
			items: [
				{ tex: t`a_n=a_1+(n-1)r`, note: "ciąg arytmetyczny" },
				{ tex: t`S_n=\dfrac{a_1+a_n}{2}\cdot n=\dfrac{2a_1+(n-1)r}{2}\cdot n` },
				{ tex: t`a_n=\dfrac{a_{n-1}+a_{n+1}}{2}`, note: "sąsiednie wyrazy ciągu arytmetycznego, n ≥ 2" },
				{ tex: t`a_n=a_1\cdot q^{\,n-1}`, note: "ciąg geometryczny" },
				{ tex: t`S_n=a_1\cdot\dfrac{1-q^n}{1-q}`, note: "q ≠ 1; dla q = 1: Sₙ = n·a₁" },
				{ tex: t`a_n^2=a_{n-1}\cdot a_{n+1}`, note: "sąsiednie wyrazy ciągu geometrycznego, n ≥ 2" },
				{ tex: t`S=\dfrac{a_1}{1-q}`, note: "szereg geometryczny, |q| < 1", poziom: "R" },
				{ tex: t`\lim_{n\to\infty}q^n=0`, note: "|q| < 1", poziom: "R" },
				{ tex: t`K_n=K\left(1+\dfrac{p}{100}\right)^{n}`, note: "procent składany" },
			],
		},
		{
			title: "Trygonometria",
			items: [
				{ fig: "tabela-tryg", note: "wartości dla wybranych kątów" },
				{ tex: t`\sin^2\alpha+\cos^2\alpha=1` },
				{ tex: t`\operatorname{tg}\alpha=\dfrac{\sin\alpha}{\cos\alpha}`, note: "cos α ≠ 0" },
				{ tex: t`\sin(90^\circ-\alpha)=\cos\alpha\qquad \cos(90^\circ-\alpha)=\sin\alpha` },
				{ tex: t`\sin(180^\circ-\alpha)=\sin\alpha\qquad \cos(180^\circ-\alpha)=-\cos\alpha\qquad \operatorname{tg}(180^\circ-\alpha)=-\operatorname{tg}\alpha` },
				{ tex: t`\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta`, poziom: "R" },
				{ tex: t`\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta`, poziom: "R" },
				{ tex: t`\sin 2\alpha=2\sin\alpha\cos\alpha` , poziom: "R" },
				{ tex: t`\cos 2\alpha=\cos^2\alpha-\sin^2\alpha=2\cos^2\alpha-1=1-2\sin^2\alpha`, poziom: "R" },
				{ tex: t`\sin\alpha+\sin\beta=2\sin\dfrac{\alpha+\beta}{2}\cos\dfrac{\alpha-\beta}{2}`, poziom: "R" },
				{ tex: t`\cos\alpha+\cos\beta=2\cos\dfrac{\alpha+\beta}{2}\cos\dfrac{\alpha-\beta}{2}`, poziom: "R" },
			],
		},
		{
			title: "Trójkąt",
			items: [
				{ tex: t`\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}=2R`, note: "twierdzenie sinusów" , poziom: "R" },
				{ tex: t`c^2=a^2+b^2-2ab\cos\gamma`, note: "twierdzenie cosinusów" },
				{ tex: t`P=\tfrac12 a h_a=\tfrac12 ab\sin\gamma` },
				{ tex: t`P=\sqrt{p(p-a)(p-b)(p-c)}\qquad p=\dfrac{a+b+c}{2}`, note: "wzór Herona" },
				{ tex: t`P=\dfrac{abc}{4R}=r\cdot p` },
				{ tex: t`h=\dfrac{a\sqrt3}{2}\qquad P=\dfrac{a^2\sqrt3}{4}\qquad R=\dfrac{a\sqrt3}{3}\qquad r=\dfrac{a\sqrt3}{6}`, note: "trójkąt równoboczny" },
				{ tex: t`R=\tfrac12c\qquad r=\dfrac{a+b-c}{2}\qquad h_c=\dfrac{ab}{c}`, note: "trójkąt prostokątny, c – przeciwprostokątna" },
				{ tex: t`\dfrac{P_1}{P_2}=k^2`, note: "pola figur podobnych w skali k" },
			],
		},
		{
			title: "Koło i czworokąty",
			items: [
				{ tex: t`P=\pi r^2\qquad L=2\pi r` },
				{ tex: t`l=\dfrac{\alpha}{360^\circ}\cdot 2\pi r\qquad P=\dfrac{\alpha}{360^\circ}\cdot\pi r^2`, note: "łuk i wycinek" },
				{ tex: t`\alpha_{\text{wpisany}}=\tfrac12\,\alpha_{\text{środkowy}}`, note: "oparte na tym samym łuku; kąt oparty na średnicy jest prosty" },
				{ tex: t`P=\dfrac{a+b}{2}\cdot h`, note: "trapez" },
				{ tex: t`P=a h=ab\sin\alpha`, note: "równoległobok" },
				{ tex: t`P=\tfrac12 d_1 d_2`, note: "romb (i deltoid)" },
				{ tex: t`\alpha+\gamma=\beta+\delta=180^\circ`, note: "czworokąt wpisany w okrąg", poziom: "R" },
				{ tex: t`a+c=b+d`, note: "czworokąt opisany na okręgu", poziom: "R" },
			],
		},
		{
			title: "Geometria analityczna",
			items: [
				{ tex: t`|AB|=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}` },
				{ tex: t`S=\left(\dfrac{x_A+x_B}{2},\ \dfrac{y_A+y_B}{2}\right)`, note: "środek odcinka" },
				{ tex: t`a=\dfrac{y_B-y_A}{x_B-x_A}=\operatorname{tg}\alpha`, note: "współczynnik kierunkowy, α – kąt nachylenia do osi Ox" },
				{ tex: t`y=a_1x+b_1\parallel y=a_2x+b_2\iff a_1=a_2`, note: "proste równoległe" },
				{ tex: t`y=a_1x+b_1\perp y=a_2x+b_2\iff a_1a_2=-1`, note: "proste prostopadłe", poziom: "R" },
				{ tex: t`(y-y_A)(x_B-x_A)=(y_B-y_A)(x-x_A)`, note: "prosta przez A i B" },
				{ tex: t`d=\dfrac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}`, note: "odległość punktu od prostej; od matury 2025 tylko rozszerzenie", poziom: "R" },
				{ tex: t`(x-a)^2+(y-b)^2=r^2`, note: "okrąg o środku (a, b)" },
				{ tex: t`x^2+y^2-2ax-2by+c=0\qquad c=a^2+b^2-r^2`, note: "postać ogólna okręgu o środku (a, b)", poziom: "R" },
				{ tex: t`P_{\triangle ABC}=\tfrac12\big|(x_B-x_A)(y_C-y_A)-(y_B-y_A)(x_C-x_A)\big|`, note: "pole trójkąta z wierzchołków", poziom: "R" },
				{ tex: t`\overrightarrow{AB}=[x_B-x_A,\ y_B-y_A]\qquad |\vec u|=\sqrt{u_1^2+u_2^2}`, note: "wektor i jego długość", poziom: "R" },
			],
		},
		{
			title: "Stereometria",
			items: [
				{ tex: t`V=P_p\cdot H`, note: "graniastosłup" },
				{ tex: t`V=\tfrac13 P_p\cdot H`, note: "ostrosłup" },
				{ tex: t`V=\pi r^2H,\quad P_b=2\pi rH`, note: "walec" },
				{ tex: t`V=\tfrac13\pi r^2H,\quad P_b=\pi r l`, note: "stożek (l – tworząca)" },
				{ tex: t`V=\tfrac43\pi r^3,\quad P=4\pi r^2`, note: "kula" },
			],
		},
		{
			title: "Kombinatoryka",
			items: [
				{ tex: t`n!=1\cdot 2\cdot\ldots\cdot n,\quad 0!=1` },
				{ tex: t`\binom{n}{k}=\dfrac{n!}{k!\,(n-k)!}`, note: "0 ≤ k ≤ n" , poziom: "R" },
				{ tex: t`\binom nk=\binom n{n-k}\qquad \binom nk+\binom n{k+1}=\binom{n+1}{k+1}`, poziom: "R" },
				{ tex: t`n^k`, note: "k-wyrazowe ciągi z n elementów (z powtórzeniami)" },
				{ tex: t`\dfrac{n!}{(n-k)!}`, note: "k-wyrazowe ciągi różnowartościowe" , poziom: "R" },
				{ tex: t`(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^k`, note: "dwumian Newtona", poziom: "R" },
			],
		},
		{
			title: "Prawdopodobieństwo i statystyka",
			items: [
				{ tex: t`P(A)=\dfrac{|A|}{|\Omega|}`, note: "zdarzenia jednakowo prawdopodobne" },
				{ tex: t`P(A')=1-P(A)` },
				{ tex: t`P(A\cup B)=P(A)+P(B)-P(A\cap B)` },
				{ tex: t`P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}`, note: "P(B) > 0", poziom: "R" },
				{ tex: t`P(A)=P(A\mid B_1)P(B_1)+\ldots+P(A\mid B_n)P(B_n)`, note: "prawdopodobieństwo całkowite", poziom: "R" },
				{ tex: t`P(B_k\mid A)=\dfrac{P(B_k)\,P(A\mid B_k)}{P(A)}`, note: "wzór Bayesa", poziom: "R" },
				{ tex: t`P(S_n=k)=\binom{n}{k}p^k(1-p)^{n-k}`, note: "schemat Bernoulliego", poziom: "R" },
				{ tex: t`\bar x=\dfrac{x_1+\ldots+x_n}{n}`, note: "średnia arytmetyczna" },
				{ tex: t`\dfrac{a+b}{2}\ge\sqrt{ab}`, note: "średnia arytmetyczna i geometryczna, a, b ≥ 0; równość ⇔ a = b", poziom: "R" },
				{ tex: t`\sigma^2=\dfrac{(x_1-\bar x)^2+\ldots+(x_n-\bar x)^2}{n}\qquad \sigma=\sqrt{\sigma^2}`, note: "wariancja i odchylenie standardowe" },
			],
		},
		{
			title: "Pochodna",
			poziom: "R",
			items: [
				{ tex: t`(c)'=0\qquad (x^r)'=r\,x^{r-1}`, poziom: "R" },
				{ tex: t`\big(\sqrt x\big)'=\dfrac{1}{2\sqrt x}\qquad \left(\dfrac1x\right)'=-\dfrac1{x^2}`, poziom: "R" },
				{ tex: t`(f\pm g)'=f'\pm g'\qquad (c\cdot f)'=c\cdot f'`, poziom: "R" },
				{ tex: t`(f\cdot g)'=f'g+fg'`, poziom: "R" },
				{ tex: t`\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}`, poziom: "R" },
				{ tex: t`\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)`, poziom: "R" },
				{ tex: t`y=f'(x_0)(x-x_0)+f(x_0)`, note: "styczna w punkcie x₀", poziom: "R" },
			],
		},
	],

	podstawa: [
		{
			title: "Równania z wartością bezwzględną",
			items: [
				{ tex: t`|x-a|=b\iff x=a-b\ \lor\ x=a+b`, note: "dla b ≥ 0; np. |x + 4| = 5 daje x = −9 lub x = 1" },
				{ tex: t`|x-a|`, note: "odległość liczby x od liczby a na osi liczbowej" },
			],
		},
		{
			title: "Dziedzina i wykresy",
			items: [
				{ tex: t`\dfrac{1}{g(x)}:\ g(x)\ne0\qquad \sqrt{g(x)}:\ g(x)\ge0\qquad \log_a g(x):\ g(x)>0`, note: "zawsze zaczynaj od dziedziny" },
				{ tex: t`y=f(x-p)+q`, note: "przesunięcie wykresu o wektor [p, q]" },
				{ tex: t`\log_a 1=0\qquad \log_a a=1` },
			],
		},
		{
			title: "Funkcja liniowa i kwadratowa",
			items: [
				{ tex: t`x_w=p=\dfrac{x_1+x_2}{2}`, note: "oś symetrii paraboli leży w połowie między miejscami zerowymi" },
				{ tex: t`a>0:\ ZW=\langle q,\infty)\qquad a<0:\ ZW=(-\infty,q\rangle` },
			],
		},
		{
			title: "Ciągi i procenty",
			items: [
				{ tex: t`a_n-a_m=(n-m)\,r\qquad \dfrac{a_n}{a_m}=q^{\,n-m}` },
				{ tex: t`x\cdot\left(1+\tfrac{p}{100}\right)\cdot\left(1-\tfrac{p}{100}\right)=x\left(1-\tfrac{p^2}{10\,000}\right)<x`, note: "podwyżka i obniżka o p% nie znoszą się" },
				{ tex: t`\text{z }a\%\text{ do }b\%:\ \text{zmiana o }(b-a)\text{ punktów procentowych}` },
			],
		},
		{
			title: "Planimetria",
			items: [
				{ tex: t`(n-2)\cdot180^\circ`, note: "suma kątów wewnętrznych n-kąta" },
				{ tex: t`\dfrac{n(n-3)}{2}`, note: "liczba przekątnych n-kąta" },
				{ tex: t`AS:SA'=2:1`, note: "środkowe przecinają się w stosunku 2 : 1 od wierzchołka" },
				{ tex: t`d=a\sqrt2`, note: "przekątna kwadratu" },
			],
		},
		{
			title: "Trójkąty 30°-60°-90° i 45°-45°-90°",
			items: [
				{ fig: "trojkaty", note: "naprzeciw kąta 30° leży bok dwa razy krótszy od przeciwprostokątnej" },
				{ tex: t`a,\ a\sqrt3,\ 2a\qquad a,\ a,\ a\sqrt2`, note: "zależności między bokami" },
			],
		},
		{
			title: "Trygonometria",
			items: [
				{ tex: t`\operatorname{tg}(90^\circ-\alpha)=\dfrac1{\operatorname{tg}\alpha}` },
				{ tex: t`\operatorname{tg}^2\alpha+1=\dfrac{1}{\cos^2\alpha}` },
			],
		},
		{
			title: "Bryły",
			items: [
				{ tex: t`d=a\sqrt3\qquad d=\sqrt{a^2+b^2+c^2}`, note: "przekątna sześcianu i prostopadłościanu" },
				{ tex: t`l^2=r^2+H^2`, note: "stożek: tworząca, promień, wysokość" },
				{ tex: t`P_c=P_b+2P_p\qquad P_c=P_b+P_p`, note: "pole całkowite: graniastosłup / ostrosłup" },
				{ tex: t`\dfrac{V_1}{V_2}=k^3`, note: "stosunek objętości brył podobnych w skali k" },
			],
		},
	],

	rozszerzenie: [
		{
			title: "Przekształcenia wykresów",
			items: [
				{ tex: t`y=-f(x)\ \text{(symetria względem }Ox)\qquad y=f(-x)\ \text{(względem }Oy)` },
			],
		},
		{
			title: "Wielomiany i równania",
			items: [
				{ tex: t`W(a)=0 \iff (x-a)\mid W(x)`, note: "twierdzenie Bézouta; reszta z dzielenia przez (x − a) to W(a)" },
				{ tex: t`x=\dfrac pq,\quad p\mid a_0,\ q\mid a_n`, note: "kandydaci na pierwiastki wymierne" },
				{ tex: t`x_1+x_2+x_3=-\dfrac ba\qquad x_1x_2+x_1x_3+x_2x_3=\dfrac ca\qquad x_1x_2x_3=-\dfrac da`, note: "Viète dla ax³ + bx² + cx + d" },
				{ tex: t`|x_1-x_2|=\dfrac{\sqrt\Delta}{|a|}` },
				{ tex: t`x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2` },
				{ tex: t`\dfrac1{x_1}+\dfrac1{x_2}=\dfrac{x_1+x_2}{x_1x_2}` },
				{ tex: t`x_1^3+x_2^3=(x_1+x_2)^3-3x_1x_2(x_1+x_2)` },
				{ tex: t`\Delta>0,\ \ x_1x_2>0,\ \ x_1+x_2>0`, note: "dwa różne pierwiastki dodatnie (a ≠ 0)" },
				{ tex: t`\Delta>0,\ \ x_1x_2<0`, note: "pierwiastki różnych znaków" },
			],
		},
		{
			title: "Nierówności i logarytmy",
			items: [
				{ tex: t`a+\dfrac1a\ge2`, note: "a > 0" },
				{ tex: t`\log_{a^k}b=\tfrac1k\log_a b` },
				{ tex: t`0<a<1:\ \log_a x<\log_a y\iff x>y`, note: "przy podstawie < 1 zmieniamy zwrot nierówności" },
			],
		},
		{
			title: "Trygonometria",
			items: [
				{ tex: t`\sin^2\alpha=\dfrac{1-\cos2\alpha}{2}\qquad \cos^2\alpha=\dfrac{1+\cos2\alpha}{2}` },
				{ tex: t`\sin x=\sin a\iff x=a+2k\pi\ \lor\ x=\pi-a+2k\pi` },
				{ tex: t`\cos x=\cos a\iff x=a+2k\pi\ \lor\ x=-a+2k\pi` },
				{ tex: t`\operatorname{tg}x=\operatorname{tg}a\iff x=a+k\pi`, note: "k – liczba całkowita" },
				{ tex: t`T=\dfrac{2\pi}{|b|}\ \text{dla}\ \sin(bx),\cos(bx)\qquad T=\dfrac{\pi}{|b|}\ \text{dla}\ \operatorname{tg}(bx)`, note: "okres podstawowy" },
			],
		},
		{
			title: "Granice i pochodna",
			items: [
				{ tex: t`\lim_{n\to\infty}\dfrac{a_kn^k+\ldots}{b_kn^k+\ldots}=\dfrac{a_k}{b_k}`, note: "ten sam stopień licznika i mianownika" },
				{ tex: t`f'(x)>0\ \text{na przedziale}\Rightarrow f\ \text{rosnąca}`, note: "f′ < 0 ⇒ malejąca" },
				{ tex: t`f'(x_0)=0\ \text{i zmiana znaku } f' \Rightarrow \text{ekstremum w } x_0`, note: "z + na − maksimum, z − na + minimum" },
				{ tex: t`x=a:\ \lim_{x\to a^\pm}f(x)=\pm\infty\qquad y=b:\ \lim_{x\to\pm\infty}f(x)=b`, note: "asymptota pionowa i pozioma" },
			],
		},
		{
			title: "Geometria analityczna",
			items: [
				{ tex: t`d(S,l)=r`, note: "prosta l styczna do okręgu" },
				{ tex: t`|S_1S_2|=r_1+r_2\qquad |S_1S_2|=|r_1-r_2|`, note: "okręgi styczne zewnętrznie / wewnętrznie" },
				{ tex: t`d=\dfrac{|C_1-C_2|}{\sqrt{A^2+B^2}}`, note: "odległość prostych Ax + By + C₁ = 0 i Ax + By + C₂ = 0" },
			],
		},
		{
			title: "Kombinatoryka i prawdopodobieństwo",
			items: [
				{ tex: t`2^n`, note: "liczba wszystkich podzbiorów zbioru n-elementowego" },
				{ tex: t`|A\cup B|=|A|+|B|-|A\cap B|` },
				{ tex: t`P(A\cap B)=P(A)\cdot P(B)`, note: "zdarzenia niezależne" },
			],
		},
		{
			title: "Stereometria",
			items: [
				{ tex: t`\text{krawędzie boczne równe}\qquad \Rightarrow\text{spodek wysokości w środku okręgu opisanego na podstawie}` },
				{ tex: t`\text{ściany boczne jednakowo nachylone}\qquad \Rightarrow\text{spodek w środku okręgu wpisanego}` },
				{ tex: t`H=\dfrac{a\sqrt6}{3},\qquad V=\dfrac{a^3\sqrt2}{12}`, note: "czworościan foremny o krawędzi a" },
				{ tex: t`r^2+d^2=R^2`, note: "przekrój kuli płaszczyzną w odległości d od środka" },
			],
		},
	],
};
