"use client";
import { useState } from "react";

type Artwork = {
    img: string;
    title: string;
    desc: string;
};

export default function ProjectsSection() {
    const artworks: Artwork[] = [
        {
            img: "/images/awork1.png",
            title: "Golden Hour",
            desc: "This is a 2D illustration of myself and my dog. Using Adobe Photoshop, I was able to capture the lovely moment my dog and I shared every afternoon. Where we both enjoy the presence of one another under the sunny sky."
        },
        {
            img: "/images/awork2-2.png",
            title: "Popmart Skullpanda",
            desc: "This is a project of creating a 3D character inspired by the POPMART merchandise. My character is based from the Skullpanda figurines. While I based the character design off from my seatmate."
        },
        {
            img: "/images/awork3.png",
            title: "Medieval Weapons",
            desc: "I recreated some of the iconic weapons from The Lord of the Rings using Blender and Adobe Substance Painter. Some weapons are based from the film, while others were based from the concept art."
        },
    ];

    const [selectedArt, setSelectedArt] = useState<Artwork | null>(null);

    return (
        <section
            id="projects"
            className="relative flex flex-col items-center justify-center text-center -mt-24"
            style={{
                height: "calc(100vh + 6rem)",
                backgroundImage: "url('/images/Projects3.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="max-w-10l mx-auto px-8">
                <h2 className="text-6xl font-serif text-[#1c6391] mb-24 tracking-wide">
                    Projects
                </h2>

                <div className="flex flex-row space-x-12 justify-center items-start">
                    {artworks.map((art, i) => (
                        <div
                            key={i}
                            onClick={() => setSelectedArt(art)}
                            className="group bg-white/70 rounded-xl shadow-md backdrop-blur-sm p-6 w-[420px] hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer relative"
                        >
                            <img
                                src={art.img}
                                alt={art.title}
                                className="rounded-lg object-cover w-full h-[420px] mb-4"
                            />

                            <h3 className="text-4xl text-[#1c6391] mb-2">
                                {art.title}
                            </h3>

                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-2xl font-semibold rounded-xl">
                                Click to view
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Popup */}
            {selectedArt && (
                <div
                    className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50 animate-fadeIn"
                    onClick={() => setSelectedArt(null)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-2xl p-8 w-[850px] max-h-[85vh] overflow-y-auto animate-zoomIn text-left relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="absolute top-6 right-6 text-3xl text-gray-600 hover:text-black"
                            onClick={() => setSelectedArt(null)}
                        >
                            ✕
                        </button>

                        <img
                            src={selectedArt.img}
                            alt={selectedArt.title}
                            className="rounded-lg w-full max-h-[65vh] object-contain"
                        />

                        <h3 className="text-5xl text-[#1c6391] mt-6 mb-4">
                            {selectedArt.title}
                        </h3>

                        <p className="text-lg leading-relaxed font-medium text-[#153850]">
                            {selectedArt.desc}
                        </p>
                    </div>
                </div>
            )}
        </section>
    );
}
