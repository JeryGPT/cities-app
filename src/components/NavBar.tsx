"use client"

import Link from "next/link";

export default function NavBar() {
    return (
        <header className="w-full h-14 flex items-center p-4 ml-6 bg-black/10 justify-around ">
            <Link href={"/"} className="">
                Apka
            </Link>
            <div className="flex justify-around ">
                <Link href={"/"}>
                    Apka
                </Link>
            </div>
        </header>
    )
}