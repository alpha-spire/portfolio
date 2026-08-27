import Screenshots from "../components/Screenshots";
import Image from "next/image";

export default function Home() {
    const shots = [
        { src: "/c1.png", alt: "Écran de connexion de Party" },
        { src: "/c2.png", alt: "Écran d'accueil des discussions de Party" },
        { src: "/c3.png", alt: "Écran de création d'un évènement" },
    ];

    return (
        <main className="min-h-screen bg-gray-950 text-white">
            {/* HERO */}
            <section
                id="hero"
                className="min-h-screen flex flex-col justify-center px-6 max-w-4xl mx-auto"
            >
                <h1 className="text-4xl font-bold mb-2">Emmanuel Poulin</h1>
                <h2 className="text-xl text-blue-400 mb-4">
                    Développeur Web & Mobile Fullstack JavaScript — Junior
                </h2>
                <p className="text-gray-400 mb-8 max-w-xl">
                    React · React Native · Node.js · MongoDB
                </p>
                <div className="flex gap-4">
                    <a
                        href="https://github.com/alpha-spire"
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition"
                    >
                        GitHub
                    </a>
                    <a
                        href="#contact"
                        className="px-6 py-3 border border-gray-600 hover:border-gray-400 rounded-lg transition"
                    >
                        Me contacter
                    </a>
                </div>
            </section>

            {/* À PROPOS */}
            <section
                id="apropos"
                className="px-6 py-12 max-w-4xl mx-auto"
            >
                <h2 className="text-2xl font-bold mb-10">À propos</h2>
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    <p className="text-gray-400 max-w-xl">
                        Trente ans à enseigner les sciences physiques, et,
                        depuis 2017, l&apos;informatique : algorithmique,
                        Python, structures de données, bases de données.
                        Expliquer une notion difficile jusqu&apos;à ce
                        qu&apos;elle soit comprise, c&apos;est mon métier
                        quotidien — et c&apos;est une compétence qui sert autant
                        en revue de code qu&apos;en classe. En 2025, j&apos;ai
                        complété ce socle par la formation Concepteur
                        Développeur d&apos;Applications à La Capsule : React,
                        React Native, Node.js, MongoDB. Je veux aujourd&apos;hui
                        passer de l&apos;explication du code à son écriture, au
                        sein d&apos;une équipe.
                    </p>
                    <Image
                        src="/portrait_red.jpg"
                        alt="portrait d'Emmanuel Poulin"
                        width={120}
                        height={120}
                        className="w-32 h-32 shrink-0 object-cover rounded-full "
                    />
                </div>
            </section>

            {/* PROJETS */}
            <section id="projets" className="py-12 px-6 max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold mb-10">Projets</h2>
                <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                    <h3 className="text-xl font-bold mb-2">Party</h3>
                    <p className="text-gray-400 mb-4">
                        Application mobile de partage de photos
                        d&apos;événements. Les participants centralisent leurs
                        photos en temps réel. Refonte complète post-formation :
                        architecture, hooks personnalisés, typage strict
                        TypeScript, système d&apos;amis.
                    </p>
                    <Screenshots shots={shots} />
                    <div className="flex flex-wrap gap-2 mb-6">
                        {[
                            "React Native",
                            "TypeScript",
                            "Redux Toolkit",
                            "Node.js",
                            "Express",
                            "MongoDB",
                            "Cloudinary",
                        ].map((tech) => (
                            <span
                                key={tech}
                                className="px-3 py-1 bg-blue-900 text-blue-300 rounded-full text-sm"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                    <div className="flex gap-4">
                        <a
                            href="https://youtube.com/shorts/GYn7BHEvrFg?feature=share"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition text-sm"
                        >
                            ▶ Démo vidéo
                        </a>
                        <a
                            href="https://github.com/alpha-spire/NewParty"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 border border-gray-600 hover:border-gray-400 rounded-lg transition text-sm"
                        >
                            GitHub
                        </a>
                    </div>
                </div>
            </section>

            {/* STACK */}
            <section id="stack" className="py-12 px-6 max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold mb-10">Stack</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                        <h3 className="text-blue-400 font-semibold mb-4">
                            Front-end
                        </h3>
                        <ul className="text-gray-400 space-y-2">
                            {[
                                "HTML5 / CSS3",
                                "JavaScript / TypeScript",
                                "React",
                                "Next.js",
                                "Redux",
                                "Tailwind CSS",
                            ].map((item) => (
                                <li key={item}>▸ {item}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                        <h3 className="text-blue-400 font-semibold mb-4">
                            Back-end
                        </h3>
                        <ul className="text-gray-400 space-y-2">
                            {[
                                "Node.js / Express",
                                "MongoDB / Mongoose",
                                "API REST",
                                "JWT",
                            ].map((item) => (
                                <li key={item}>▸ {item}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                        <h3 className="text-blue-400 font-semibold mb-4">
                            Mobile
                        </h3>
                        <ul className="text-gray-400 space-y-2">
                            {["React Native"].map((item) => (
                                <li key={item}>▸ {item}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                        <h3 className="text-blue-400 font-semibold mb-4">
                            Outils
                        </h3>
                        <ul className="text-gray-400 space-y-2">
                            {["Git / GitHub", "Vercel", "TDD", "Postman"].map(
                                (item) => (
                                    <li key={item}>▸ {item}</li>
                                ),
                            )}
                        </ul>
                    </div>
                </div>
            </section>

            {/* CONTACT */}
            <section id="contact" className="py-12 px-6 max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold mb-10">Contact</h2>
                <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                    <p className="text-gray-400 mb-8">
                        Disponible pour un stage ou un poste à temps partiel.
                        N&apos;hésitez pas à me contacter.
                    </p>
                    <div className="flex flex-col gap-4">
                        <a
                            href="mailto:plemel61p2@free.fr"
                            className="flex items-center gap-3 text-gray-300 hover:text-white transition"
                        >
                            <span className="text-blue-400">✉</span>{" "}
                            plemel61p2@free.fr
                        </a>
                        <a
                            href="https://www.linkedin.com/in/emmanuel-poulin-737542384/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 text-gray-300 hover:text-white transition"
                        >
                            <span className="text-blue-400">in</span> LinkedIn
                        </a>
                        <a
                            href="https://github.com/alpha-spire"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 text-gray-300 hover:text-white transition"
                        >
                            <span className="text-blue-400">⌥</span> GitHub
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}
