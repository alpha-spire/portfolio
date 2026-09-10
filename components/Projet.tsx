import Screenshots, { type Shot } from "./Screenshots";

type ProjetProps = {
    titre: string;
    description: string;
    technos: string[];
    demoUrl?: string; // le ? rend la prop facultative
    repoUrl?: string;
    apkUrl?: string;
    shots: Shot[];
};

export default function Projet(props: ProjetProps) {
    const { titre, description, technos, demoUrl, repoUrl, apkUrl, shots } = props;

    return (
        <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
            <h3 className="text-xl font-bold mb-2">{titre}</h3>
            <p className="text-gray-400 mb-4">{description}</p>
            <Screenshots shots={shots} />
            <div className="flex flex-wrap gap-2 mb-6">
                {technos.map((tech: string) => (
                    <span
                        key={tech}
                        className="px-3 py-1 bg-blue-900 text-blue-300 rounded-full text-sm"
                    >
                        {tech}
                    </span>
                ))}
            </div>
            <div className="flex gap-4">
                {demoUrl && (
                    <a
                        href={demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition text-sm"
                    >
                        ▶ Démo vidéo
                    </a>
                )}
                {repoUrl && (
                    <a
                        href={repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 border border-gray-600 hover:border-gray-400 rounded-lg transition text-sm"
                    >
                        GitHub
                    </a>
                )}
                {apkUrl && (
                    <a
                        href={apkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 border border-gray-600 hover:border-gray-400 rounded-lg transition text-sm"
                    >
                        Télecharger pour Android
                    </a>
                )}
            </div>
        </div>
    );
}
