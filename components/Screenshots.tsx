"use client";

import Image from "next/image";
import { useState } from "react";

export type Shot = {
    src: string;
    alt: string;
};

export default function Screenshots({ shots }: { shots: Shot[] }) {
    const [selected, setSelected] = useState<Shot | null>(null);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3  gap-2 ">
            {shots.map((e: Shot) => {
                return (
                    <button
                        type="button"
                        key={e.src}
                        onClick={() => setSelected(e)}
                        className="cursor-pointer focus:ring-2 focus:ring-blue-400"
                    >
                        <Image
                            src={e.src}
                            alt={e.alt}
                            width={587}
                            height={1283}
                            className="w-full h-auto rounded-lg"
                        />
                    </button>
                );
            })}
            {selected && (
                <div
                    className="flex items-center justify-center z-50 fixed inset-0 bg-black/80"
                    onClick={() => setSelected(null)}
                >
                    <Image
                        src={selected.src}
                        alt={selected.alt}
                        width={587}
                        height={1283}
                        className=" max-h-[90vh] w-auto"
                    />
                </div>
            )}
        </div>
    );
}
