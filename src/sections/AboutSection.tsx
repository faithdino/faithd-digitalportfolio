export default function AboutSection() {
    return (
        <section
            id="about"
            className="relative min-h-screen w-full flex items-center bg-cover bg-left backdrop-blur-xl"
            style={{ backgroundImage: "url('/images/illust2.png')" }}
        >
            <div className="relative z-10 flex w-full h-full p-20">

                {/* Intro */}
                <div className="w-1/2 pr-16 flex flex-col justify-center">
                    <h2 className="text-6xl font-serif text-[#1c6391] mb-6 tracking-wide">
                        About
                    </h2>

                    <p className="mt-4 mb-10 text-lg leading-relaxed font-semibold text-[#153850] ">
                        Hello! I’m Faith Dino, currently pursuing a bachelor’s degree
                        in digital animation. I explore a variety of media mainly digital
                        illustration, 3D Art, and traditional painting. My works resonate
                        with nature, warm atmosphere, and anything I'm fond of.
                    </p>

                    {/* Experiences */}
                    <h3 className="mt-4 text-4xl font-serif text-[#1c6391]">
                        Experiences and Education
                    </h3>

                    <div className="mt-4 mb-10 text-lg leading-relaxed font-semibold text-[#153850] ">
                        <p><strong>November 2024 – Present</strong><br />Freelance Live Painter – Engrave & Co.</p>
                        <p className="mt-4"><strong>February 2024 – Present</strong><br />Freelance Digital Illustrator</p>
                        <p className="mt-4"><strong>August 2022 – Present</strong><br />BS in Entertainment and Multimedia Computing<br />Major in Digital Animation, Jose Rizal University</p>
                    </div>
                </div>

                {/* Portrait */}
                <div className="w-1/2 flex justify-end items-center">
                    <img
                        src="/images/MyPicture.jpg"
                        alt="Photo of Faith"
                        className="h-[85vh] w-auto object-cover rounded-3xl shadow-xl"
                    />
                </div>
            </div>
        </section>
    );
}
