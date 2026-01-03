import { motion } from "framer-motion";

export default function BudgetRing({ percent }) {
    return (
        <motion.div
            className="relative w-40 h-40 flex items-center justify-center"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
        >
            <svg className="w-full h-full rotate-[-90deg]">
                <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="#1f2937"
                    strokeWidth="10"
                    fill="none"
                />
                <motion.circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="#22c55e"
                    strokeWidth="10"
                    fill="none"
                    strokeDasharray="440"
                    strokeDashoffset={440 - (440 * percent) / 100}
                    initial={{ strokeDashoffset: 440 }}
                    animate={{ strokeDashoffset: 440 - (440 * percent) / 100 }}
                />
            </svg>
            <span className="absolute text-xl font-bold text-white">
                {percent}%
            </span>
        </motion.div>
    );
}
