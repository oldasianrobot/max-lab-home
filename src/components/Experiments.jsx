import './Experiments.css'

/* Experiment data, with stable IDs. */
const EXPERIMENTS = [
    {
        num: '001',
        date: '2026-02-27',
        title: 'The AAPI Grocery Index',
        desc: 'Tracking how inflation is impacting the prices of Asian foods in the U.S.',
        link: 'https://inflation.mleungphd.org',
    },
    {
        num: '002',
        date: '2026-02-27',
        title: 'AI Finance Web',
        desc: (
            <>
                An interactive map of the intertwined AI financing ecosystem. The data is based on the article written by Rogé Karma, "Something Ominous Is Happening in the AI Economy," The Atlantic, December 10, 2025.{' '}
                <a href="https://www.theatlantic.com/economy/2025/12/nvidia-ai-financing-deals/685197/" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>
                    Read the article
                </a>
            </>
        ),
        link: 'https://aifinance.mleungphd.org',
    },
    {
        num: '003',
        date: '2026-03-13',
        title: 'Disturbance Fields',
        desc: 'Analyzing anti-Asian violence in San Francisco (2019–2022) through demographic saturation and incident reporting density.',
        link: 'https://disturbance.mleungphd.org',
    },
    {
        num: '004',
        date: '2026-03-20',
        title: 'AAVRv01',
        desc: 'An early study using radiant flares to represent incidents of anti-Asian violence.',
        link: 'https://aavrv01.mleungphd.org',
    },
    {
        num: '005',
        date: '2026-03-20',
        title: 'AAVR Fluid',
        desc: 'An interactive generative art experience that renders anti-Asian hate crime data as live fluid trails — where each particle\'s color, weight, and trajectory carries the encoded record of violence, absence, and everything the data could not reach.',
        link: 'https://aavr.fluid.mleungphd.org',
    },
    {
        num: '006',
        date: '2026-03-22',
        title: 'AAVR Fluidv02',
        desc: 'A second study isolates a single fluid trail so you can follow its movement.',
        link: 'https://aavr.fluidv02.mleungphd.org',
    },
    {
        num: '007',
        date: '2026-04-03',
        title: 'AAVR Sound',
        desc: 'A two-act, scroll-free data visualization of anti-Asian hate rates in the United States, expressed through generative sound and visual composition.',
        link: 'https://aavr.soundv01.mleungphd.org',
    },
    {
        num: '008',
        date: '2026-06-10',
        title: 'Voight-Kampff Empathy Unit',
        desc: 'A browser-based homage to the Voight-Kampff machine from Blade Runner. Answer three questions while the unit magnifies your eye, renders a faux-thermal scan, and performs its HUMAN or REPLICANT verdict. The analysis is pure theater — nothing is recorded.',
        link: 'https://empathy-detector.mleungphd.org',
    },
    {
        num: '009',
        date: '2026-06-10',
        title: 'Sato-Miller AAPI Identity Test',
        desc: 'A satirical auxiliary to the Voight-Kampff unit (SM-1882) that performs racial classification of Asian American identity with total confidence and zero coherence. The machine is always the butt of the joke — never the person in the chair.',
        link: 'https://sato-miller.mleungphd.org',
    },
    {
        num: '010',
        date: '2026-09-06',
        title: 'The Data Center Next Door',
        desc: <><em>The Data Center Next Door</em> is an educational simulation developed for the Critical Studies Program (Fall 2026) at the California College of the Arts. Students consider how the operation of one massive data center can affect a community over time. Set in the fictional community of Crystal Valley, the simulation follows residents through a decade of decisions concerning CCACore Industries and the social consequences of its facility.</>,
        image: '/images/data-center-next-door.jpeg',
        imageAlt: 'Crystal Valley in the simulation, with residents, mountain scenery, and the proposed data center site.',
        link: 'https://datacenter.mleungphd.org/',
    },
    {
        num: '011',
        date: '2026-09-16',
        title: 'The Oracle and The Below',
        desc: <><em>The Oracle and The Below</em> is an educational simulation about the human labor behind artificial intelligence. Students describe photographs, correct labels, and make judgments about art as they build the Oracle’s knowledge. Changing rules, hidden standards, and uncertain pay invite students to consider who controls the value of their work.</>,
        image: '/images/oracle-and-the-below.webp',
        imageAlt: 'The magnificent Oracle, an imagined machine built through human contributions.',
        link: 'https://oracle.mleungphd.org/',
    },
    {
        num: '012',
        date: '2026-11-20',
        title: 'Signal Lost',
        desc: 'Choose a president to portray and make twelve decisions during a crisis.',
        link: 'https://signallost.mleungphd.org/',
    },
    {
        num: '013',
        date: '2026-10-28',
        title: 'American Politics 2026',
        desc: 'Course readings on the 2026 midterms, polling, San Francisco elections, and ballot measures.',
        link: 'https://midterms2026.mleungphd.org/',
    },
    {
        num: '014',
        date: '2026-12-19',
        title: 'Years Lost',
        desc: 'Each arc traces one person’s years lived and estimated years lost. The project examines fatal violence in the United States in cases where public accounts raise the possibility of anti-Asian racism, anti-Muslim bias, or anti-Arab bias.',
        image: '/images/years-lost.png',
        imageAlt: 'Arcs show years lived in blue and estimated years lost in orange.',
        link: 'https://yearslost.mleungphd.org/',
    },
    {
        num: '015',
        date: '2026-10-04',
        title: 'Neko Nibbles',
        desc: 'In this Social Problems game, students play as cats trying to secure food, water, and shelter as supply chains come under pressure.',
        link: 'https://nekonibbles.mleungphd.org/',
    },
    {
        num: '017',
        date: '2026-12-18',
        title: 'Otter Bay',
        desc: 'Spend time with Pip and Pebble, two young sea otters who swim, nap, and hold paws as they float.',
        link: 'https://playotterbay.netlify.app/',
    },
    {
        num: '018',
        date: '2026-12-16',
        title: 'Wiggles',
        desc: 'Guide a baby manatee through a lily pond, tickle him, or watch him search for duckweed.',
        link: 'https://wigglestoplay.netlify.app/',
    },
]

// Use the project date, not the last repository edit. Same-day entries
// follow the original homepage numbering, newest first.
const newestFirst = [...EXPERIMENTS].sort((a, b) =>
    b.date.localeCompare(a.date) || Number(b.num) - Number(a.num)
)
export const featured = newestFirst.find(project => project.link)

const collections = [
    {
        title: 'Representing Anti-Asian Violence and Racism',
        question: 'What disappears when an incident becomes a data point?',
        ids: ['003', '004', '005', '006', '007'],
    },
    {
        title: 'AI-Assisted Instruction',
        question: 'Who makes the decisions, and who lives with the consequences?',
        ids: ['011', '010', '015', '012', '013'],
    },
    {
        title: 'Experimental Works',
        question: 'How does interaction change what we notice and care about?',
        ids: ['009', '008', '014', '017', '018'],
    },
    {
        title: 'AAPI Issues',
        question: 'How do prices and investments shape everyday life?',
        ids: ['001', '002'],
    },
]

export function highlight(event) {
    const card = event.currentTarget
    const bounds = card.getBoundingClientRect()
    card.style.setProperty('--mouse-x', (event.clientX - bounds.left) + 'px')
    card.style.setProperty('--mouse-y', (event.clientY - bounds.top) + 'px')
}

export default function Experiments() {
    return (
        <section className="experiments section section-animate" id="experiments">
            <div className="container">
                <h2 className="section-label">Projects</h2>
                <div className="experiments__grid">
                    {collections.map(({ title, question, ids }) => (
                        <details key={title} className="collection">
                            <summary className="exp-card" onMouseMove={highlight}>
                                <span className="exp-card__title">{title}</span>
                                <span className="exp-card__desc">{question}</span>
                                <span className="exp-card__tag">{ids.length} projects</span>
                            </summary>
                            <div className="projects">
                                {newestFirst.filter(project => ids.includes(project.num)).map(project => (
                                        <article key={project.num}>
                                            <h3>
                                                {project.link ? (
                                                    <a href={project.link} target="_blank" rel="noreferrer">
                                                        {project.title} <span aria-hidden="true">↗</span>
                                                    </a>
                                                ) : project.title}
                                            </h3>
                                            {!project.link && <p className="project-pending">Link pending</p>}
                                            <p className="exp-card__desc">{project.desc}</p>
                                        </article>
                                ))}
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    )
}
