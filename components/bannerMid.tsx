'use client'

import Image from 'next/image'
import { useTranslations } from '@/hooks/useTranslations'
import ScrollReveal from '@/components/animations/scroll-reveal'
import { fadeLeft, fadeRight } from '@/lib/animations'

export default function BannerMid() {
	const { t } = useTranslations()
	return (
		<section className="flex flex-col xl:flex-row justify-center items-center gap-6 overflow-x-clip px-4 py-8 text-white sm:px-6 xl:gap-10">
			<ScrollReveal variants={fadeLeft} className='w-full min-w-0 max-w-[300px] shrink-0'>
				<Image
					src="/perfil.png"
					alt="Silas Mariosa"
					width={300}
					height={300}
					className="h-auto w-full"
				></Image>
			</ScrollReveal>
			<ScrollReveal variants={fadeRight} delay={0.15} className='flex w-full min-w-0 max-w-lg flex-col gap-2 break-words'>
				<h1 className='font-bold text-4xl'>{t('bannerMid', 'title')}</h1>
				<h3 className='font-semibold text-[#a6a6a6]'>{t('bannerMid', 'description')}</h3>
				<p>
					{t('bannerMid', 'text')}
				</p>
			</ScrollReveal>
		</section>
	)
}
