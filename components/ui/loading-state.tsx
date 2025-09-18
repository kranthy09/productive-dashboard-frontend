// frontend/components/ui/loading-state.tsx
import { motion } from 'framer-motion'

export function LoadingState({ message = "Loading..." }: { message?: string }) {
    return (
        <div className="flex flex-col items-center justify-center py-12">
            <div className="relative">
                {/* Outer ring */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 rounded-full border-4 border-purple-200 border-t-purple-600"
                />

                {/* Inner ring */}
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-2 w-12 h-12 rounded-full border-4 border-pink-200 border-t-pink-600"
                />

                {/* Center dot */}
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="absolute inset-4 w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600"
                />
            </div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 text-sm text-black dark:text-gray-400"
            >
                {message}
            </motion.p>
        </div>
    )
}