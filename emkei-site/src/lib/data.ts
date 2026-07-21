export type Post = {
	slug: string;
	tag: string;
	title: string;
	img: string;
	author: string;
	readingTime: string;
	date: string;
	excerpt: string;
	pullQuote: string;
	body: string[];
	subheading: string;
	subbody: string;
};

export const posts: Post[] = [
	{
		slug: 'rvmc-2025-status-report',
		tag: 'Capacity Building',
		title: "What the RVMC 2025 Status Report reveals about Africa's vaccine manufacturing reality",
		img: 'Production plant',
		author: 'EMKEI Analysis',
		readingTime: '8 min read',
		date: 'Jul 2025',
		excerpt:
			"Africa's vaccine manufacturing ambitions have never been clearer — nor the gap between aspiration and infrastructure more measurable.",
		pullQuote: 'Skills, not steel, are the binding constraint on self-sufficiency.',
		subheading: 'The three levers that matter',
		subbody:
			'Technology selection tuned to African infrastructure, GMP-ready training built around real equipment, and regulatory systems strong enough to earn WHO benchmarks.',
		body: [
			"Africa's vaccine manufacturing ambitions have never been clearer — nor the gap between aspiration and infrastructure more measurable. The 2025 status report offers a candid look at where the continent stands.",
			'From feasibility and process economics to regulatory lot-release systems, the pathway to resilience runs through workforce capability and locally-grounded process design.'
		]
	},
	{
		slug: 'african-vaccine-manufacturing-gavi-crisis',
		tag: 'Biomanufacturing Insights',
		title: "How African vaccine manufacturing can overcome GAVI's $3B crisis",
		img: 'Vials / QC lab',
		author: 'EMKEI Analysis',
		readingTime: '6 min read',
		date: 'Jun 2025',
		excerpt:
			"Financing gaps threaten to stall a decade of momentum. The path forward runs through demand certainty and locally-grounded process economics.",
		pullQuote: 'Sustainable demand — not one-off grants — is what anchors a manufacturing base.',
		subheading: 'Financing that follows capability',
		subbody:
			'Pooled procurement, milestone-based investment and regional demand aggregation turn fragile pilots into bankable manufacturing programs.',
		body: [
			"A $3B financing gap threatens to stall a decade of momentum in African vaccine manufacturing. But the constraint is as much structural as it is monetary.",
			'Demand certainty, pooled procurement, and process economics tuned to local infrastructure are what convert political will into resilient, bankable manufacturing capacity.'
		]
	},
	{
		slug: 'biomanufacturing-workforce-skills',
		tag: 'Biomanufacturing Insights',
		title: "Building Africa's biomanufacturing workforce: why skills are the real infrastructure",
		img: 'Trainees on floor',
		author: 'EMKEI Analysis',
		readingTime: '7 min read',
		date: 'May 2025',
		excerpt:
			"You can import a bioreactor. You cannot import the operators, quality teams and trainers who make it produce to standard.",
		pullQuote: 'A plant is only as capable as the people who run it.',
		subheading: 'From operator to trainer-of-trainers',
		subbody:
			'Layered training — operator competency, quality systems, and local trainer pipelines — is what makes technical capacity stick after the consultants leave.',
		body: [
			'You can import a bioreactor. You cannot import the operators, quality teams and trainers who make it produce to standard, batch after batch.',
			'Sustainable capacity is built through layered training: operator-level competency, quality systems fluency, and a local pipeline of trainers who keep the knowledge on the continent.'
		]
	}
];

export function getPost(slug: string): Post | undefined {
	return posts.find((p) => p.slug === slug);
}

export type Service = {
	no: string;
	title: string;
	desc: string;
	img: string;
};

export const services: Service[] = [
	{
		no: '01',
		title: 'Strategic biomanufacturing consultancy',
		desc: 'Comprehensive feasibility studies across health and industrial biotech — technology selection, process economics, market analysis, and regulatory pathways grounded in African infrastructure realities.',
		img: 'Strategy session'
	},
	{
		no: '02',
		title: 'Capacity building & training',
		desc: 'Customized technical training in fermentation, purification, scale-up and GMP compliance, from operator level to training-of-trainers, tailored to your equipment and regulatory context.',
		img: 'GMP training'
	},
	{
		no: '03',
		title: 'Regulatory system strengthening',
		desc: 'Inspector training, assessment framework development, policy advisory and WHO ML3 certification pathway support across multiple African regulatory authorities.',
		img: 'Regulatory review'
	},
	{
		no: '04',
		title: 'Lot release systems',
		desc: 'Laboratory training, protocol development, QC system design and assessor competency programs aligned with WHO standards for vaccines and biologics.',
		img: 'QC laboratory'
	}
];

export type Faq = {
	question: string;
	answer: string;
};

export const faqs: Faq[] = [
	{
		question: 'Does EMKEI conduct feasibility studies for bio-based manufacturing in Africa?',
		answer:
			'Yes. We deliver comprehensive feasibility studies for both health biotechnology (vaccines, biologics) and industrial biotechnology (biofuels, bio-based chemicals, SAF) — including technology selection, process economics, market analysis, regulatory pathways, and investment requirements.'
	},
	{
		question: 'Does EMKEI train our staff in bioprocessing and GMP manufacturing operations?',
		answer:
			'Yes. We design customized technical training in fermentation, purification, scale-up and GMP compliance, from operator-level skills to training-of-trainers, tailored to your specific equipment, processes and regulatory requirements.'
	},
	{
		question: "Can EMKEI support a biotech capacity-building program we're implementing?",
		answer:
			'Yes. We partner with NGOs, bilateral agencies and development organizations as training delivery partners, technical advisors, and consortium members — with a proven track record on USAID, GIZ, WHO and Africa CDC projects.'
	},
	{
		question: "Does EMKEI strengthen national regulatory authorities' capacity?",
		answer:
			'Yes. We build regulatory systems through inspector training, assessment framework development, policy advisory and WHO ML3 pathway support across Kenya, Rwanda, Ghana, Nigeria, Senegal and South Africa.'
	},
	{
		question: 'Does EMKEI help establish lot release systems for vaccines and biologics?',
		answer:
			'Yes. We build lot-release capacity through laboratory training, protocol development, QC system design and assessor competency programs aligned with WHO standards.'
	}
];

export const navItems = [
	{ href: '/', label: 'Home' },
	{ href: '/services', label: 'Services' },
	{ href: '/about', label: 'About' },
	{ href: '/blog', label: 'Blog' },
	{ href: '/faq', label: 'FAQ' },
	{ href: '/contact', label: 'Contact' }
];
