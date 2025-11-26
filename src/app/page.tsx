import LandingSection from "@/sections/LandingSection";
import AboutSection from "@/sections/AboutSection";
import SocialsSection from "@/sections/SocialsSection";
import ProjectsSection from "@/sections/ProjectsSection";


export default function HomePage() {
    return (
        <main className="w-full overflow-hidden">
            <LandingSection />
            <AboutSection />
            <ProjectsSection />
            <SocialsSection />
        </main>
    );
}