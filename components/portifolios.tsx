'use client'

import { ChevronRight } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Button } from "./ui/button"
import { Card } from "./ui/card"
import Image from "next/image"
import { useTranslations } from "@/hooks/useTranslations"
import { useRouter } from "next/navigation"
import ScrollReveal from "@/components/animations/scroll-reveal"
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container"

interface PortifolioProps {
	id: number
	title: string[]
	description: string[]
	image: string
	abount: string[]
}

export default function Portifolios({ data, isHome }: { data: PortifolioProps[], isHome?: boolean }) {
	const { t } = useTranslations()
	const { push } = useRouter()
	const prefersReducedMotion = useReducedMotion()

	if (!data) {
		return null
	}

	const portifolioData = isHome ? data.filter(({ id }) => [12, 1, 10, 11].includes(id)) : data as PortifolioProps[]
	const remainingProjects = data.length - portifolioData.length

	return (
		<section id='portifolios' className="mx-auto mb-[5%] flex w-full max-w-5xl min-w-0 flex-col gap-4 px-4 text-white sm:px-6">
			{!isHome ? null :
				<ScrollReveal className="flex justify-center items-center mb-4">
					<h2 className="text-center text-2xl sm:text-[48px] max-w-md font-bold leading-tight">{t('Portifolio', 'titleCard')}</h2>
				</ScrollReveal>
			}
			<StaggerContainer className="flex flex-col gap-8">
				{portifolioData.map((portifolio) => (
					<StaggerItem key={portifolio.id}>
						<motion.div
							whileHover={prefersReducedMotion ? undefined : { y: -4 }}
							transition={{ duration: 0.25 }}
						>
							<Card className="flex w-full min-w-0 flex-col items-center justify-between lg:flex-row bg-[#151922] border-[#151922] p-4 sm:p-6 lg:items-stretch gap-6 transition-shadow duration-300 hover:shadow-[0_8px_40px_rgba(82,113,255,0.15)]">
								<div className="w-full min-w-0 max-w-sm rounded-xl bg-gradient-to-r from-[#cdffd8] to-[#94b9ff] p-3 sm:p-4 lg:flex-1">
									<div className="relative aspect-[3/2] w-full">
										<Image src={portifolio.image} alt={t(portifolio.title[0], portifolio.title[1])} fill sizes="(max-width: 640px) 80vw, 384px" className="object-contain"></Image>
									</div>
								</div>
								<div className="flex w-full min-w-0 max-w-xl flex-col gap-2 break-words text-white lg:flex-1">
									<div className="justify-center sm:justify-start items-center sm:items-start">
										<h3 className="text-3xl font-semibold sm:text-4xl lg:text-5xl">{t(portifolio.title[0], portifolio.title[1])}</h3>
										<p className="font-semibold text-[#5271ff] text-lg">{t(portifolio.description[0], portifolio.description[1])}</p>
										<p className="text-sm">{t(portifolio.abount[0], portifolio.abount[1])}</p>
									</div>
									<div className="flex flex-row justify-end items-center mt-2">
										<Button onClick={() => { push(`/portifolio/${portifolio.id}`) }} className="bg-[#5271ff] hover:bg-gradient-to-r from-[#cdffd8] to-[#94b9ff] hover:text-[#5271ff] text-white font-light px-8 py-2 hover- rounded-lg">{t('Portifolio', 'buttonMore')}</Button>
									</div>
								</div>
							</Card>
						</motion.div>
					</StaggerItem>
				))}
			</StaggerContainer>
			{!isHome ? null :
				<ScrollReveal delay={0.2} className="mt-6">
					<div className="relative flex flex-col items-center gap-5 rounded-2xl border border-[#5271ff]/40 bg-[#151922] px-6 py-10 sm:px-10 overflow-hidden">
						<div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#8c52ff]/10 via-transparent to-[#5ce1e6]/10" />
						<p className="relative text-[#a6a6a6] text-center text-sm sm:text-base font-medium">
							{t('Portifolio', 'moreProjects').replace('{count}', String(remainingProjects))}
						</p>
						<motion.div
							className="relative"
							whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
							whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
							animate={prefersReducedMotion ? undefined : {
								boxShadow: [
									'0 0 20px rgba(82, 113, 255, 0.3)',
									'0 0 40px rgba(140, 82, 255, 0.5)',
									'0 0 20px rgba(82, 113, 255, 0.3)',
								],
							}}
							transition={prefersReducedMotion ? undefined : {
								boxShadow: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
							}}
							style={{ borderRadius: '0.75rem' }}
						>
							<Button
								onClick={() => { push('/portifolio') }}
								className="group bg-gradient-to-r from-[#8c52ff] to-[#5ce1e6] hover:from-[#5271ff] hover:to-[#5271ff] h-auto min-h-11 max-w-full whitespace-normal px-4 py-3 text-base font-semibold text-white sm:px-8 sm:text-xl rounded-xl shadow-[0_4px_24px_rgba(82,113,255,0.4)]"
							>
								{t('Portifolio', 'viewAllPortifolio')}
								<ChevronRight className="ml-2 w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:translate-x-1" />
							</Button>
						</motion.div>
					</div>
				</ScrollReveal>
			}
		</section>
	)
}
