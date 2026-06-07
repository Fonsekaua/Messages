import { motion } from "framer-motion";
import { main } from "framer-motion/client";
type Props = {
    text: string
}
export function LoadingComponent({text}:Props){
    return (
         <div>
        <motion.p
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
          {text}
        </motion.p>

        <div className="flex gap-2 justify-center">
          <motion.span
            className="w-3 h-3 rounded-full bg-gray-500"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: 0
            }}
          />

          <motion.span
            className="w-3 h-3 rounded-full bg-gray-500"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: 0.2
            }}
          />

          <motion.span
            className="w-3 h-3 rounded-full bg-gray-500"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: 0.4
            }}
          />
        </div>
      </div>
    )
}