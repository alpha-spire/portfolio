import Image from "next/image";

type Shot = {
    src: string;
    alt: string;
};

export default function Screenshots({ shots }: { shots: Shot[] }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3  gap-2 ">
            {shots.map((e: Shot) => (
                <Image
                    src={e.src}
                    key={e.src}
                    alt={e.alt}
                    width={587}
                    height={1283}
                    className="w-full h-auto rounded-lg"
                />
            ))}
        </div>
    );
}
