// Oficjalne arkusze CKE z matematyki (sesja główna, maj).
// Linki prowadzą bezpośrednio do plików PDF na serwerze CKE, więc nie trzymamy
// kopii w repozytorium i zawsze pobiera się aktualna wersja z oficjalnego źródła.

const F23 = "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne";
const F15 = "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne";

export const CKE_PAGES = {
	f2023: "https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/",
	f2015: "https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/arkusze/",
	yearF2023: (y) =>
		`https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/arkusze/${y}-2/`,
	yearF2015: (y) =>
		`https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/arkusze/${y}-2/`,
};

const f23 = (rok, yy, aSuffix, zasadyDir) => {
	const p = `${F23}/${rok}/Matematyka/poziom_podstawowy`;
	const r = `${F23}/${rok}/Matematyka/poziom_rozszerzony`;
	const zP = zasadyDir ? `${F23}/${rok}/${zasadyDir}` : p;
	const zR = zasadyDir ? `${F23}/${rok}/${zasadyDir}` : r;
	const a = aSuffix ? "-A" : "";
	const tail = aSuffix ? "-arkusz" : "";
	return [
		{
			rok,
			formula: "2023",
			poziom: "podstawowy",
			kod: `MMAP-P0-100-${yy}05`,
			arkusz: `${p}/MMAP-P0-100${a}-${yy}05${tail}.pdf`,
			zasady: `${zP}/MMAP-P0-100-${yy}05-zasady.pdf`,
			strona: CKE_PAGES.yearF2023(rok),
		},
		{
			rok,
			formula: "2023",
			poziom: "rozszerzony",
			kod: `MMAP-R0-100-${yy}05`,
			arkusz: `${r}/MMAP-R0-100${a}-${yy}05${tail}.pdf`,
			zasady: `${zR}/MMAP-R0-100-${yy}05-zasady.pdf`,
			strona: CKE_PAGES.yearF2023(rok),
		},
	];
};

const emap = (rok, yy, zasadyDir) => [
	{
		rok,
		formula: "2015",
		poziom: "podstawowy",
		kod: `EMAP-P0-100-${yy}05`,
		arkusz: `${F15}/${rok}/Matematyka/poziom_podstawowy/EMAP-P0-100-${yy}05.pdf`,
		zasady: `${F15}/${rok}/${zasadyDir}/EMAP-P0-100-${yy}05-zasady.pdf`,
		strona: CKE_PAGES.yearF2015(rok),
	},
	{
		rok,
		formula: "2015",
		poziom: "rozszerzony",
		kod: `EMAP-R0-100-${yy}05`,
		arkusz: `${F15}/${rok}/Matematyka/poziom_rozszerzony/EMAP-R0-100-${yy}05.pdf`,
		zasady: `${F15}/${rok}/${zasadyDir}/EMAP-R0-100-${yy}05-zasady.pdf`,
		strona: CKE_PAGES.yearF2015(rok),
	},
];

const mma = (rok, yy, zasady) => {
	const base = `${F15}/${rok}/formula_od_2015`;
	return [
		{
			rok,
			formula: "2015",
			poziom: "podstawowy",
			kod: `MMA-P1_1P-${yy}2`,
			arkusz: `${base}/matematyka/MMA-P1_1P-${yy}2.pdf`,
			zasady: zasady ? `${base}/Zasady_oceniania/${zasady.p}` : null,
			strona: CKE_PAGES.yearF2015(rok),
		},
		{
			rok,
			formula: "2015",
			poziom: "rozszerzony",
			kod: `MMA-R1_1P-${yy}2`,
			arkusz: `${base}/matematyka/MMA-R1_1P-${yy}2.pdf`,
			zasady: zasady ? `${base}/Zasady_oceniania/${zasady.r}` : null,
			strona: CKE_PAGES.yearF2015(rok),
		},
	];
};

// Stara formuła 2015 w maju 2023 i 2024 (dla absolwentów sprzed reformy).
const F15M = (rok) => `${F15}/${rok}/Matematyka`;
const EMAP_STARA = [
	{
		rok: 2024,
		formula: "2015",
		poziom: "podstawowy",
		kod: "EMAP-P0-100-2405",
		arkusz: `${F15M(2024)}/poziom_podstawowy/EMAP-P0-100-A-2405-arkusz.pdf`,
		zasady: `${F15M(2024)}/poziom_podstawowy/EMAP-P0-100-2405-zasady.pdf`,
		strona: CKE_PAGES.f2015,
	},
	{
		rok: 2024,
		formula: "2015",
		poziom: "rozszerzony",
		kod: "EMAP-R0-100-2405",
		arkusz: `${F15M(2024)}/poziom_rozszerzony/EMAP-R0-100-A-2405-arkusz.pdf`,
		zasady: "https://egzaminy.gov.pl/pliki/6974/081b7869649da47d6c7a1e2c00efcdf8dca4721a5f4e1d626d0d6f4dd0a4e4ba",
		strona: CKE_PAGES.f2015,
	},
	{
		rok: 2023,
		formula: "2015",
		poziom: "podstawowy",
		kod: "EMAP-P0-100-2305",
		arkusz: `${F15M(2023)}/poziom_podstawowy/EMAP-P0-100-2305.pdf`,
		zasady: `${F15M(2023)}/poziom_podstawowy/EMAP-P0-100-2305-zasady.pdf`,
		strona: CKE_PAGES.f2015,
	},
	{
		rok: 2023,
		formula: "2015",
		poziom: "rozszerzony",
		kod: "EMAP-R0-100-2305",
		arkusz: `${F15M(2023)}/poziom_rozszerzony/EMAP-R0-100-2305.pdf`,
		zasady: `${F15M(2023)}/poziom_rozszerzony/EMAP-R0-100-2305-zasady.pdf`,
		strona: CKE_PAGES.f2015,
	},
];

export const ARKUSZE = [
	...f23(2026, 26, true, null),
	...f23(2025, 25, true, "zasady_oceniania"),
	...f23(2024, 24, true, null),
	...EMAP_STARA.filter((a) => a.rok === 2024),
	...f23(2023, 23, false, null),
	...EMAP_STARA.filter((a) => a.rok === 2023),
	...emap(2022, 22, "Zasady_oceniania"),
	...emap(2021, 21, "Zasady_Oceniania"),
	...mma(2020, 20, { p: "MMA-PP-202_zasady.pdf", r: "MMA-PR-202_zasady.pdf" }),
	...mma(2019, 19, { p: "MMA-P1_1P-192_model.pdf", r: "MMA-R1_1P-192_model.pdf" }),
	...mma(2018, 18, {
		p: "MMA-P1_1P-182_zasady_oceniania.pdf",
		r: "MMA-R1_1P-182_zasady_oceniania.pdf",
	}).map((a) => ({ ...a, strona: CKE_PAGES.f2015 })),
];

// Starsze roczniki formuły 2015, które CKE trzyma tylko na stronach archiwum.
export const ARCHIWUM = [2017, 2016, 2015];

// Arkusze próbne, diagnostyczne i pokazowe CKE (obie formuły).
// Pliki z serwisu egzaminy.gov.pl (nowa strona CKE) lub z cke.gov.pl.
const EG = "https://egzaminy.gov.pl/pliki";
const PROBNY24 = "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Probny/2024/Matematyka/poziom_rozszerzony";

// Oficjalna karta „Wybrane wzory matematyczne” (formuła 2023, PP i PR).
export const KARTA_WZOROW_CKE =
	"https://egzaminy.gov.pl/pliki/28173/aedb61b01499f033dcfde7391ac703b9626520c767bd2fc5c15540c8e5c4082d";

export const CKE_MATERIALY =
	"https://egzaminy.gov.pl/cke/egzamin-maturalny/formula-2023/materialy-dodatkowe";

export const CKE_MATERIALY_F2015 =
	"https://egzaminy.gov.pl/cke/egzamin-maturalny/formula-2015/materialy-dodatkowe";

export const PROBNE = [
	{
		id: "2612",
		formula: "2023",
		nazwa: "Grudzień 2026",
		typ: "Próbny egzamin maturalny",
		arkusze: [
			{
				poziom: "podstawowy",
				kod: "MMAP-P0-100-2612",
				arkusz: `${EG}/33287/2c9f4f5b4c18c0deaa48cd6e427f356bd93ab96a0b82234fbb1851f36858ab84`,
				zasady: `${EG}/33302/f248b5924a0779765ee69913a62fbab0fafc762f0d24ac6310e551324d64d2d0`,
			},
		],
	},
	{
		id: "2603",
		formula: "2023",
		nazwa: "Marzec 2026",
		typ: "Próbny egzamin maturalny",
		arkusze: [
			{
				poziom: "podstawowy",
				kod: "MMAP-P0-100-2601",
				arkusz: `${EG}/29744/0c56f9baed01d1e779c74abd8a3ffb9df3d838377144182e7323695c4501f0c3`,
				zasady: `${EG}/29743/e534ac4d9d82d07768027652a3ffaf8401a0c6d1291ad940a3d3c5262d854853`,
			},
		],
	},
	{
		id: "2412",
		formula: "2023",
		nazwa: "Grudzień 2024",
		typ: "Test diagnostyczny",
		arkusze: [
			{
				poziom: "podstawowy",
				kod: "MMAP-P0-100-2412",
				arkusz: `${EG}/27210/ab0587b1efa434b049783f27b1473f3273f0529ce1796f4201ad8f49f7d01efa`,
				zasady: `${EG}/27209/866c4db1a62e8c767f0d51fc03f6d5c0b1094dbdc300d04100535a2600ac348b`,
			},
			{
				poziom: "rozszerzony",
				kod: "MMAP-R0-100-2412",
				arkusz: `${PROBNY24}/MMAP-R0-100-A-2412-arkusz.pdf`,
				zasady: `${PROBNY24}/MMAP-R0-100-200-300-400-700-Q00-K00-2412-zasady.pdf`,
			},
		],
	},
	{
		id: "2312",
		formula: "2023",
		nazwa: "Grudzień 2023",
		typ: "Test diagnostyczny",
		arkusze: [
			{
				poziom: "podstawowy",
				kod: "MMAP-P0-100-2312",
				arkusz: `${EG}/29180/521142eabe01c4815f1f6f4c957f2779d746590c1383fbdbe95dc82d7b0e705c`,
				zasady: `${EG}/29179/a24b17f7ed0693ce03ce83f6a3a624cb7b26c0b18d4bbf2bc3bf20a700ca9075`,
			},
		],
	},
	{
		id: "2212",
		formula: "2023",
		nazwa: "Grudzień 2022",
		typ: "Test diagnostyczny",
		arkusze: [
			{
				poziom: "podstawowy",
				kod: "MMAP-P0-100-2212",
				arkusz: `${EG}/28820/10f33b1a377ec8bb9660fe8af932039cf91e7827ab59de6bede64bbb87327a55`,
				zasady: `${EG}/28819/8e3850651cf941917c04089dd4460e352a96b82268b80df59e8955f2fd2cb7da`,
			},
			{
				poziom: "rozszerzony",
				kod: "MMAP-R0-100-2212",
				arkusz: `${EG}/28839/de5c99d4c914680a6b84411b1ee080faf44e65de4aedf4fb1893c4e6dac99e37`,
				zasady: `${EG}/28838/85ac15204bc0b42c7aa9cd5ca513ae000bf8ec5da8593edd7955c019b15224fb`,
			},
		],
	},
	{
		id: "2209",
		formula: "2023",
		nazwa: "Wrzesień 2022",
		typ: "Test diagnostyczny",
		arkusze: [
			{
				poziom: "podstawowy",
				kod: "MMAP-P0-100-2209",
				arkusz: `${EG}/28334/0677ea08efe97b4ca3f4b4a812d8d6f335e6ef76a7a25a95af50dc2ff579b294`,
				zasady: `${EG}/28333/26263d1d25f85517d831c9d4105531022fc483faf25eedacb3f8758f76ec4b86`,
			},
		],
	},
	{
		id: "2203",
		formula: "2023",
		nazwa: "Marzec 2022",
		typ: "Arkusz pokazowy",
		arkusze: [
			{
				poziom: "podstawowy",
				kod: "MMAP-P0-100-2203",
				arkusz: `${EG}/29472/02dd9c53cb0929f01fa61bbde7a7cfdb9123038cbb7f08c8106e8a42f08166d1`,
				zasady: `${EG}/29471/0da056682359adf5a381716e7c8a6f05eb7073f4a216a1e4ebc7ba88ebc22054`,
			},
			{
				poziom: "rozszerzony",
				kod: "MMAP-R0-100-2203",
				arkusz: `${EG}/29481/bf5b8ad2951bee12b9c7c49a14e7b515803d8e2a00878230967ee761099f3dfc`,
				zasady: `${EG}/29480/92d2f8f6f335d427bd7c9a37fae5f7a7fdf85dcc301d3101ec1d59b2d66e1ff7`,
			},
		],
	},
	{
		id: "2103",
		formula: "2015",
		nazwa: "Marzec 2021",
		typ: "Próbny egzamin maturalny",
		arkusze: [
			{
				poziom: "podstawowy",
				kod: "EMAP-P0-100-2103",
				arkusz: `${EG}/26637/54c0eb91a26c8db863c22135a99f8c632ee4813a9f7d54afae8c83e72be92cc7`,
				zasady: `${EG}/26636/0749dca265cd8f9397be96d3723daa7f52005c15504e2d2ad1c601cdd5dafc15`,
			},
			{
				poziom: "rozszerzony",
				kod: "EMAP-R0-100-2103",
				arkusz: `${EG}/26654/a68251cba6d1fe64b638165b6e87213d30440ac09d2d031552147603ef288138`,
				zasady: `${EG}/26653/e68b60bd1be3b77e05751a419dd380695382b747a8bb2583a7bed0e48407f45a`,
			},
		],
	},
	{
		id: "2020",
		formula: "2015",
		nazwa: "2020",
		typ: "Próbny egzamin maturalny",
		arkusze: [
			{
				poziom: "podstawowy",
				kod: "MMA-P1_1P (2020)",
				arkusz: `${EG}/26228/6357ac2cddfc06899f46eb476750237952c8c5ec36ddcd16ee647ef319395eb7`,
				zasady: `${EG}/26227/87be15783f2cd75c2e386a4e2ac6dc94e5f690c7fe3432f3c2324e154b4ccfab`,
			},
			{
				poziom: "rozszerzony",
				kod: "MMA-R1_1P (2020)",
				arkusz: `${EG}/26233/54634ed9358fb3cf0bed7edb61ddb4f38b3ec3b989ec0e50ea26337ab7290026`,
				zasady: `${EG}/26232/b4df51127f6555671bcb708b31fc2c525eeab39c0cb04d3582cc4b8f02fa86b9`,
			},
		],
	},
	{
		id: "1412",
		formula: "2015",
		nazwa: "Grudzień 2014",
		typ: "Próbny egzamin maturalny",
		arkusze: [
			{
				poziom: "podstawowy",
				kod: "MMA-P1 (2014)",
				arkusz: `${EG}/27996/8ef068460332c39245706e215db0d0bbabdc606920755c940419d0e684865dc6`,
				zasady: `${EG}/28004/e96906adff6dec94727da68281deda261ae8062051158fb45e5385b10c8fbd63`,
			},
			{
				poziom: "rozszerzony",
				kod: "MMA-R1 (2014)",
				arkusz: `${EG}/28005/4aaf367b082fc3df56ffb2f513d33f10ad89e7cdcfa5aa8b3a534699dd716a9b`,
				zasady: `${EG}/28012/428e9efbc3e3ec1b87b03f8225613c83425b23cdec9ddff36cbdc7d55daf4d66`,
			},
		],
	},
];
