export default function LandingSection() {
    return (
        <section
            id="home"
            className="relative flex flex-col items-center justify-center text-center -mt-24"
            style={{
                height: "calc(100vh + 6rem)", // <-- compensate for layout's pt-24 (6rem)
                backgroundImage: "url('/images/illust4.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <h2
                className="font-serif text-[#1c6391] mb-6 tracking-wide drop-shadow-lg"
                style={{ fontSize: "90px", lineHeight: "1" }}
            >
                Faith<br />
                Dino
            </h2>

            <p className="text-2xl leading-relaxed text-[#153850] font-semibold">
                Digital Portfolio · Illustration & 3D Art
            </p>
        </section>
    );
}
