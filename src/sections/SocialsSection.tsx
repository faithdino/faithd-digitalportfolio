export default function SocialsSection() {
    return (
        <section
            id="contact"
            className="relative flex flex-col items-center justify-center text-center -mt-12"
            style={{
                height: "calc(100vh + 6rem)",
                backgroundImage: "url('/images/illust4.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <h2 className="text-6xl font-serif text-[#1c6391] mb-12 tracking-wide">
                Contact
            </h2>

            <img
                src="/images/MyPicture.jpg"
                alt="Faith"
                className="w-24 h-24 rounded-full object-cover mt-4 mb-2 shadow-xl"
            />

            <h3 className="mt-4 text-4xl font-serif text-[#1c6391]">
                Faith Dino
            </h3>

            <p className="text-1xl mb-4 leading-relaxed font-semibold text-[#153850] ">
                dino.faithdg@gmail.com
            </p>

            <div className="flex flex-col items-center space-y-4">
                {[
                    { name: "Artstation", link: "https://www.artstation.com/faithdino" },
                    { name: "LinkedIn", link: "https://www.linkedin.com/in/faith-dino-334889355?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
                    { name: "Behance", link: "https://www.behance.net/faithdino" },
                    { name: "Instagram", link: "https://www.instagram.com/peytcasso" },
                ].map((item) => (
                    <a
                        key={item.name}
                        href={item.link}
                        className="w-64 py-3 px-4 flex items-center justify-center
                        bg-[#153850] text-white font-medium rounded-xl shadow
                         hover:bg-[#1c6391] hover:scale-105 hover:shadow-lg
                        transition-all duration-300 ease-out"
                    >
                        {item.name}
                    </a>

                ))}
            </div>
        </section>
    );
}
