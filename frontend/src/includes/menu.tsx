'use client'
import { User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CgGames } from "react-icons/cg";
import { FiMoreHorizontal, FiSend } from "react-icons/fi";





export default function Menu() {
    const pathname = usePathname()
    const partes = pathname.split('/')
    const navLi = [{ Icon: FiSend, link: 'message' }, { Icon: User, link: 'perfil' }, { Icon: CgGames, link: 'games' }, { Icon: FiMoreHorizontal, link: 'more' }]
    return (
        <section className="w-16 h-screen bg-mist-950 shadow  shadow-mist-800 flex items-start justify-center">
            <nav className="flex items-center justify-center h-full">
                <ul className="h-1/2 flex flex-col items-center justify-center gap-10">
                    {
                        navLi.map(({ Icon, link }, index) => (
                            <li key={index} className={`w-fit h-fit p-2 rounded-full transition-all cursor-pointer ${link == partes[1] ? 'bg-gray-900 shadow shadow-sky-800':'hover:bg-mist-800/90'}`} >
                                <Link href={`/${link}`} >
                                    <Icon
                                        size={30}
                                    />
                                </Link>
                            </li>
                        ))
                    }
                </ul>
            </nav>
        </section>
    )
}