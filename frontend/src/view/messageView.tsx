'use client'    
import MessageScreenComponent from "../components/messageScreenComponent"
import MessageDemonstrationComponent from "../components/messageDemonstrationComponent"
import { useParams } from "next/navigation"

export default function MessageView() {
    const params = useParams()
    const {id} = params
    return (
        <section className="flex flex-col  flex-1 h-full bg-mist-950 shadow shadow-mist-800 rounded-lg overflow-auto">
            {
                id ?
                    <MessageScreenComponent />
                
                :
                <div className="w-full h-full flex items-center justify-center">
                    <MessageDemonstrationComponent />
                </div>
            }
            
        </section>
    )
}
