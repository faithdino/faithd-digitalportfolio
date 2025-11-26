interface Props {
    title: string;
    description: string;
}


export default function ProjectCard({ title, description }: Props) {
    return (
        <div className="bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition cursor-pointer border border-green-200">
        <h3 className="text-2xl font-bold text-blue-700 mb-2">{title}</h3>
            <p className="text-gray-700">{description}</p>
        </div>
);
}