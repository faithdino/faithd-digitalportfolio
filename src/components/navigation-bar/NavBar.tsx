"use client";

import Link from "next/link";

export default function NavBar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/70 shadow-md">
            <div className="max-w-6xl mx-auto flex justify-between items-center py-6 px-8">

                {/* Logo icon - bfly */}
                <Link href="/" className="flex items-center">
                    <img
                        src="/images/icon.png"
                        alt="Logo"
                        className="h-11 w-auto object-contain block transition-transform duration-300 hover:scale-110 active:scale-90"
                        style={{ maxHeight: "60px" }}
                    />
                </Link>

                <div className="flex space-x-10">
                    <Link
                        href="/"
                        className="nav-link transition-all duration-300 hover:scale-105 hover:text-gray-700 active:scale-90"
                    >
                        Home
                    </Link>

                    <Link
                        href="#about"
                        className="nav-link transition-all duration-300 hover:scale-105 hover:text-gray-700 active:scale-90"
                    >
                        About
                    </Link>

                    <Link
                        href="#projects"
                        className="nav-link transition-all duration-300 hover:scale-105 hover:text-gray-700 active:scale-90"
                    >
                        Projects
                    </Link>

                    <Link
                        href="#contact"
                        className="nav-link transition-all duration-300 hover:scale-105 hover:text-gray-700 active:scale-90"
                    >
                        Contact
                    </Link>
                </div>

            </div>
        </nav>
    );
}
