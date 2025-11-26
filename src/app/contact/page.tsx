export default function ContactPage() {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center bg-blue-50 p-10 text-center">
            <h1 className="text-5xl font-bold text-blue-700 mb-4">Contact</h1>


            <div className="bg-white shadow-lg p-8 rounded-xl max-w-md w-full">
                <img
                    src="/images/MyPicture.jpg"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />


                <p className="text-lg font-medium">dino.faithdg@gmail.com</p>


                <a
                    href="mailto:dino.faithdg@gmail.com"
                    className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    Email Me
                </a>
            </div>
        </section>
    );
}