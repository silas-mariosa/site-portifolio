'use client'

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "@/hooks/useTranslations";
import { fadeUp, defaultTransition } from "@/lib/animations";

const social = [
	{
		name: "Youtube",
		link: "https://www.youtube.com/channel/UCrgLh4MaTXGJJ_KQdFOmk3w",
	},
	{
		name: "Instagram",
		link: "https://www.instagram.com/silasmv.dev/",
	},
	{
		name: "Linkedin",
		link: "https://www.linkedin.com/in/silasrmv/",
	},
]

export default function BannerTop() {
	const { t } = useTranslations();
	const prefersReducedMotion = useReducedMotion();

	return (
		<section className="flex flex-col justify-center items-center p-2 text-white">
			<motion.div
				className="flex flex-col mx-[5%] sm:mx-[20%] mt-[10%] gap-2"
				initial={prefersReducedMotion ? false : "hidden"}
				animate="visible"
				variants={{
					hidden: {},
					visible: {
						transition: { staggerChildren: 0.15, delayChildren: 0.2 },
					},
				}}
			>
				<motion.h1
					variants={fadeUp}
					transition={defaultTransition}
					className="text-[18px] sm:text-[28px] md:text-[32px] xl:text-[48px] md:text-start"
				>
					{t('headerTitle', 'title')}
				</motion.h1>
				<motion.div
					variants={fadeUp}
					transition={defaultTransition}
					className="flex flex-row justify-center md:justify-start items-center gap-4 text-white"
				>
					{
						social.map((item) => (
							<motion.a
								key={item.name}
								href={item.link}
								target="_blank"
								rel="noopener noreferrer"
								className="cursor-pointer bg-gradient-to-r from-[#8c52ff] to-[#5ce1e6] py-1 px-3 rounded-xl"
								whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
								whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
								transition={{ duration: 0.2 }}
							>
								{item.name}
							</motion.a>
						))
					}
				</motion.div>
			</motion.div>
		</section>
	);
}
