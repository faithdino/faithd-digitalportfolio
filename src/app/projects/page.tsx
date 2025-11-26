import ProjectCard from "@/components/custom-ui/cards/ProjectCard";


export default function ProjectsPage() {
    return (
        <section className="min-h-screen bg-green-50 p-10">
            <h1 className="text-5xl font-bold text-blue-700 text-center mb-10">
                Projects
            </h1>


            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ProjectCard title="Sample Project" description="A cool project" />
                <ProjectCard title="Another Project" description="Something fun" />
                <ProjectCard title="Artwork Showcase" description="Illustration" />
            </div>
        </section>
    );
}