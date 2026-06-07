import { BiMenu } from "react-icons/bi";
import MessageSendComponent from "./messageSendComponent";
import { Send } from "lucide-react";

export default function MessageScreenComponent() {
    return (
        <>
            <header className="w-full bg-mauve-900 shadow shadow-mist-900 flex px-3 py-2 items-center justify-between mb-5">
                <div className="flex items-start gap-3" >
                    <img className="w-10 rounded-full" src="https://i.pinimg.com/736x/77/8d/6a/778d6a1ab6c84f0bd9b5ea97f48e5ea4.jpg" alt="" />
                    <div>
                        <h2 className="font-bold">
                            Nome do amigo
                        </h2>
                        <small className="text-xs text-gray-400">
                            @nome-amigo
                        </small>
                    </div>
                </div>
                <menu>
                    <ul>
                        <li className="cursor-pointer">
                            <BiMenu size={35} />
                        </li>
                    </ul>
                </menu>
            </header>
            <section className="w-full px-4 flex flex-col h-full">
                                <MessageSendComponent send={true} />
                <MessageSendComponent send={false} />                <MessageSendComponent send={true} />
                <MessageSendComponent send={false} />                <MessageSendComponent send={true} />
                <MessageSendComponent send={false} />                <MessageSendComponent send={true} />
                <MessageSendComponent send={false} />                <MessageSendComponent send={true} />
                <MessageSendComponent send={false} />
            </section>
            <footer className="w-full p-2">
                <form className="flex items-center border border-mauve-500 p-1 rounded-full pl-4">
                    <input type="text" className="outline-none flex-1 text-white" placeholder="Digite aqui a sua mensagem..."/>
                    <button className="bg-sky-500 rounded-full w-8 h-8 flex items-center justify-center">
                        <Send size={20}/>
                    </button>
                </form>
            </footer>
        </>
    )
}