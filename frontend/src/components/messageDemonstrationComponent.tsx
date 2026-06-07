import { motion } from "framer-motion"
import { User } from "lucide-react"

export default function MessageDemonstrationComponent() {
    return (
        <div className="font-bold text-2xl flex flex-col items-center justify-center">
            <User size={50} />
            <motion.h1
                className="text-lg font-bold mb-10"
                animate={{
                    backgroundPosition: ["-200%", "200%"]
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                }}
                style={{
                    backgroundImage:
                        "linear-gradient(90deg, #666 0%, #fff 50%, #666 100%)",
                    backgroundSize: "200% 100%",
                    WebkitBackgroundClip: "text",
                    color: "transparent"
                }}
            >
                Suas mensagens vão estar aqui!!
            </motion.h1>


        </div>
    )
}