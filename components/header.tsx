'use client'

import { motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import AppSidebar from "./sideBar";
import Image from "next/image";
import { fadeIn, defaultTransition } from "@/lib/animations";

export default function Header() {
    const { push } = useRouter()
    const prefersReducedMotion = useReducedMotion();

    return (
        <>
            <motion.div
                className={`fixed top-2 left-2 z-50`}
                initial={prefersReducedMotion ? false : "hidden"}
                animate="visible"
                variants={fadeIn}
                transition={{ ...defaultTransition, delay: 0.1 }}
            >
                <AppSidebar />
            </motion.div>
            <motion.header
                className="flex flex-row justify-center items-center p-2 color-white"
                initial={prefersReducedMotion ? false : "hidden"}
                animate="visible"
                variants={fadeIn}
                transition={{ ...defaultTransition, delay: 0.05 }}
            >
                <motion.div
                    onClick={() => { push('/') }}
                    className="relative w-[200px] h-[60px] sm:w-[250px] sm:h-[80px] cursor-pointer"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                >
                    <Image src="/brand/mariosa-horizontal-v2.webp" alt="Logo Mariosa Tech" fill sizes="(max-width: 639px) 200px, 250px" className="object-contain"></Image>
                </motion.div>
            </motion.header>
        </>
    )
}
