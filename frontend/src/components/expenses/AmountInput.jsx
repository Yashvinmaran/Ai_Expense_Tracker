import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";

export default function AmountInput({ register }) {
    return (
        <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            whileFocus={{ scale: 1.05 }}
        >
            <Input
                type="number"
                placeholder="₹ Amount"
                {...register("amount", { required: true, min: 1 })}
                className="text-xl font-bold"
            />
        </motion.div>
    );
}
