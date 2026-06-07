'use client'
import { Search, User } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { LoadingComponent } from "./loadingComponent"
import { useParams } from "next/navigation"

function AsideFriendsComponent() {
    const params = useParams()
    const friends = ['antonio', 'jose', 'ryan', 'luiza', 'silva', 'fonseca', 'deyslan', 'kirin', 'icaro', 'tony', 'mamada']
    const groups = []
    for (let i: number = 0; i < 10; i++) {
        groups.push(`Grupo-${i}`)
    }
    const nav = ['Grupos', 'Amigos']

    const [list, setList] = useState(true)
    const [loading, setLoading] = useState(false)

    function changeList(type: boolean) {
        setLoading(true)

        setTimeout(() => {
            setList(type)
            setLoading(false)
        }, 1000)
    }
    return (
        <aside className=" w-1/5  rounded-lg flex flex-col items-center justify-center gap-10">
            <h1 className="text-xl text-center text-sky-200 font-bold">
                Mensagens
            </h1>
            <div className=" w-4/5 rounded-lg flex flex-col gap-5">
                <div className="flex items-center justify-between border border-sky-100 rounded-full  p-2 px-3">
                    <input type="text" className="outline-none" placeholder="Pesquisar amigos" />
                    <Link href={'/messages'}>
                        <Search />
                    </Link>
                </div>
                <nav>
                    <ul className="flex items-center justify-center gap-5">
                        <li
                            onClick={() => changeList(true)}
                            className={`px-2 rounded-full cursor-pointer ${list
                                    ? 'bg-sky-500'
                                    : 'border border-sky-100 hover:bg-sky-500/50'
                                }`}
                        >
                            Amigos
                        </li>

                        <li
                            onClick={() => changeList(false)}
                            className={`px-2 rounded-full cursor-pointer ${!list
                                    ? 'bg-sky-500'
                                    : 'border border-sky-100 hover:bg-sky-500/50'
                                }`}
                        >
                            Grupos
                        </li>

                    </ul>
                </nav>
            </div>
            <ul className="w-full flex flex-col items-center justify-center gap-2 h-full">
                {
                    loading ? (
                        <LoadingComponent text="carregando" />
                    ) :
                    list ?
                        friends.map((friend, index) => (
                            <Link key={index} href={`/message/friend/${index}`} className={`w-4/5 h-16 p-2 cursor-pointer rounded-md flex items-center gap-5 transition-all ${Number(params.id) == index?"bg-gray-600":" hover:bg-gray-500/50"}`}>

                                <User size={40} className="bg-sky-500 rounded-full p-1 border border-sky-200 " />
                                <div>
                                    <small className="font-black capitalize">
                                        {friend}
                                    </small>
                                    <p className="text-mauve-300 font-medium">
                                        Ultima mensagem resumida...
                                    </p>
                                </div>
                         
                            </Link>
                        ))

                        :

                        groups.map((group, index) => (
                            <Link href={`/message/group/${index}`} key={index} className={`w-4/5 h-16 p-2 cursor-pointer rounded-md flex items-center gap-5 transition-all  ${Number(params.id) == index?"bg-gray-600":" hover:bg-gray-500/50"}`}>
                                
                                <User size={40} className="bg-sky-500 rounded-full p-1 border border-sky-200 " />
                                <div>
                                    <small className="font-black capitalize">
                                        {group}
                                    </small>
                                    <p className="text-mauve-300 font-medium">
                                        Usuario-2: Ultima mensagem resumida...
                                    </p>
                                </div>
                            
                            </Link>
                        ))
                }
            </ul>
        </aside>
    )
}
export default AsideFriendsComponent