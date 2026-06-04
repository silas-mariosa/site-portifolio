'use client'

import { Smartphone, CloudCog, BookOpen } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { useTranslations } from "@/hooks/useTranslations"
import Image from "next/image"
import ScrollReveal from "@/components/animations/scroll-reveal"
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container"

type ExpertiseItem = {
	id: number
	name: string
	spanName: string
	icon?: string
	LucideIcon?: LucideIcon
	alt: string
}

export default function Expertise() {
	const { t } = useTranslations()

	const Expertises: ExpertiseItem[] = [
		{
			id: 1,
			name: t('expertise', 'name'),
			spanName: t('expertise', 'spanName'),
			icon: "/plus.png",
			alt: "plus"
		},
		{
			id: 2,
			name: t('expertise', 'ads'),
			spanName: "",
			icon: "/marketing.png",
			alt: "marketing"
		},
		{
			id: 3,
			name: t('expertise', 'webDesign'),
			spanName: "",
			icon: "/design.png",
			alt: "design"
		},
		{
			id: 4,
			name: "Next.js",
			spanName: "",
			icon: "/next.png",
			alt: "next"
		},
		{
			id: 5,
			name: "React.js",
			spanName: "",
			icon: "/react.png",
			alt: "react"
		},
		{
			id: 6,
			name: t('expertise', 'mobileDev'),
			spanName: "",
			LucideIcon: Smartphone,
			alt: "mobile"
		},
		{
			id: 7,
			name: "Dev SaaS",
			spanName: "",
			icon: "/saas.png",
			alt: "saas"
		},
		{
			id: 8,
			name: t('expertise', 'devOps'),
			spanName: "",
			LucideIcon: CloudCog,
			alt: "devops"
		},
		{
			id: 9,
			name: t('expertise', 'publisher'),
			spanName: "",
			LucideIcon: BookOpen,
			alt: "publisher"
		}
	]

	return (
		<section className="flex flex-col gap-6 justify-center items-center mb-[5%]">
			<ScrollReveal className="w-full">
				<h3 className="text-white text-center text-[28px] sm:text-[32px] md:text-[48px] px-4 font-bold my-10 sm:my-0">{t('expertise', 'developer')}</h3>
			</ScrollReveal>
			<StaggerContainer className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-4">
				{Expertises.map((expertise) => (
					<StaggerItem key={expertise.id} className="flex flex-row gap-4 mb-6">
						<div>
							{expertise.icon ? (
								<Image src={expertise.icon} alt={expertise.alt} width={42} height={42} />
							) : expertise.LucideIcon ? (
								<expertise.LucideIcon className="w-[42px] h-[42px] text-[#5271ff]" strokeWidth={1.5} />
							) : null}
						</div>
						<div className="flex flex-col">
							<p className="text-white text-[36px]">{expertise.name}</p>
							{expertise.spanName !== "" && (
								<span className="text-[#5271ff] text-[16px]">{expertise.spanName}</span>
							)}
						</div>
					</StaggerItem>
				))}
			</StaggerContainer>
		</section>
	)
}
