"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const linkData = [
    { name: 'About', path: '/dashboard/about' },
    { name: 'Setting', path: '/dashboard/setting' }
]
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const [count, setCount] = useState(0)
    const pathname = usePathname()
    console.log('pathnmame', pathname)
    return (
        <div className="border-2 border-dashed border-black p-4 w-1/2 mx-auto">
            <div className="flex gap-4  text-lg mb-4 font-bold">
                {
                    linkData.map((item) => (
                        <Link key={item.path} className={pathname == item.path ? 'text-purple-500' : 'text-black'} href={item.path}>{item.name}</Link>
                    ))
                }
            </div>
            <h2>Dashboard Layout{count}</h2>
            <button className="bg-black text-white p-2 my-4 rounded-md" onClick={() => setCount(count + 1)}>increment</button>
            {children}
        </div>
    );
}