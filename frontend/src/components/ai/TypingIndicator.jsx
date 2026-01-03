import { motion } from "framer-motion";

export default function TypingIndicator() {
    return (
        <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="text-slate-400 italic"
        >
            AI is analyzing your expenses...
        </motion.div>
    );
}
