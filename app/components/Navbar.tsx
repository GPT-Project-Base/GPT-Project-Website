"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";

 const links = [
        {href: "/", label: "Home"},
        {href: "/blog", label: "Blog"},
        {href: "/aboutus", label: "About Us"},
        {href: "/installation", label: "Installation"}
    ];

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className= "sticky top-0 bg-[#0C2C47] text-[#E4F2EA] shadow-lg px-6 py-6">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link href="/" className="text-3xl font-bold tracking-tight text-[#E4F2EA] hover:text-[#0C2C47] hover:bg-[#E4F2EA] px-4 py-2 rounded-md transition duration-300">
                    GPT Project
                </Link>
                <div className="flex items-center gap-3">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`px-4 py-2 rounded-md text-xl font-medium ${
                                pathname === link.href
                                    ? "transition duration-300 text-[#E4F2EA] hover:bg-[#E4F2EA] hover:text-[#0C2C47]"
                                    : "transition duration-300 text-[#E4F2EA] hover:bg-[#E4F2EA] hover:text-[#0C2C47]"
                            }`}>
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    )
}