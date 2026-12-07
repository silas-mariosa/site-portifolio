'use client'

import Link from "next/link";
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
				<motion.p
					variants={fadeUp}
					transition={defaultTransition}
					className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
				>
					{t('headerTitle', 'subtitle')}
				</motion.p>
				<motion.div variants={fadeUp} transition={defaultTransition} className="my-4 flex flex-wrap items-center gap-4">
					<a href="#contato" className="inline-flex min-h-11 items-center rounded-xl bg-[#a9c5ff] px-5 py-2 font-semibold text-[#111827] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
						{t('headerTitle', 'quote')}
					</a>
					<div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-slate-200">
						<span>{t('headerTitle', 'examples')}</span>
						<Link href="/portifolio/10" className="underline underline-offset-4 hover:text-white">Balaio Criativos</Link>
						<Link href="/portifolio/1" className="underline underline-offset-4 hover:text-white">Smart Gabinete</Link>
					</div>
				</motion.div>
				<motion.div
					variants={fadeUp}
					transition={defaultTransition}
					className="flex flex-row flex-wrap items-center justify-center gap-3 text-white md:justify-start"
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
