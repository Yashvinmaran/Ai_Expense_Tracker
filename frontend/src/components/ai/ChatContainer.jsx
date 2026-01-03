import { motion } from "framer-motion";
import TipCard from "./TipCard";
import TypingIndicator from "./TypingIndicator";

export default function ChatContainer({ tips, loading }) {
    return (
        <div className="space-y-4">
            {tips.map((tip, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    className="flex"
                >
                    <TipCard tip={tip} />
                </motion.div>
            ))}
            {loading && <TypingIndicator />}
        </div>
    );
}
