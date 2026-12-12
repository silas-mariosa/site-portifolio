'use client'

import { Button } from "@/components/ui/button";
import { useTranslations } from "@/hooks/useTranslations";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import ScrollReveal from "@/components/animations/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { scaleIn } from "@/lib/animations";


export default function Portifolio() {
	const id = useParams().id
	const { push } = useRouter()
	const { t } = useTranslations()
	const prefersReducedMotion = useReducedMotion()

	const portifolioData = [
		{
			id: 1,
			image: '/smartGabinete.png',
			translate: 'smartGabinete',
			image2: '/smartGrabinetePack.png',
			link: 'https://www.smartgabinete.com.br/'
		},
		{
			id: 2,
			image: '/centercar.png',
			translate: 'centercar',
			image2: '/centercarPack.png',
			link: 'https://www.centercar.com.br/'
		},
		{
			id: 3,
			image: '/economizatudo.png',
			translate: 'economizatudo',
			image2: '/economizatudoPack.png',
			link: 'https://www.economizatudo.com.br/'
		},
		{
			id: 4,
			image: '/cometa.png',
			translate: 'cometa',
			image2: '/cometaPack.png',
			link: 'https://projetocometa.vercel.app/'
		},
		{
			id: 5,
			image: '/coompa.png',
			translate: 'coompa',
			image2: '/coompaPack.png',
			link: 'https://coompa.com.br/'
		},
		{
			id: 6,
			image: '/PrimeWoodGlass.png',
			translate: 'primewoodglass',
			image2: '/PrimeWoodGlassTelas.png',
			link: 'https://www.primewoodglass.com/'
		},
		{
			id: 7,
			image: '/aluminobre.png',
			translate: 'aluminobre',
			image2: '/aluminobrePack.png',
			link: 'https://www.aluminobre.com.br/'
		},
		{
			id: 8,
			image: '/farmaco.png',
			translate: 'farmaco',
			image2: '/farmacoPack.png',
			link: 'https://farmaco.io/'
		},
		{
			id: 9,
			image: '/notebook puro sabor.png',
			translate: 'puroSabor',
			image2: '/computador puro sabor.png',
			link: 'https://purosaborconfeitaria.com/'
		},
		{
			id: 10,
			image: '/celular.png',
			translate: 'balaiocriativos',
			image2: '/telas celulares.png',
			link: 'https://www.balaiocriativos.com.br/'
		},
		{
			id: 11,
			image: '/manylinguaMobile.png',
			translate: 'manylingua',
			image2: '/manylinguaPack.png',
			link: 'https://www.manylingua.com'
		},
		{
			id: 12,
			image: '/starbloom-valley.webp',
			translate: 'starbloomValley',
			link: 'https://www.starbloomvalley.net/',
			appStoreLink: 'https://apps.apple.com/br/app/starbloom-valley/id6844331510'
		},
	]

	const filteredPortifolio = portifolioData.filter((portifolio) => portifolio.id === Number(id))

	if (!filteredPortifolio || filteredPortifolio.length === 0) {
		return (
			<div className="flex flex-col justify-center items-center">
				<h1 className="font-bold text-[28px] md:text-[36px] xl:text-[48px]">{t(`Portifolio`, 'notFound')}</h1>
				<Button
					className="bg-gradient-to-r from-[#8c52ff] to-[#5ce1e6] hover:bg-gradient-to-tr hover:from-[#8c52ff] hover:to-[#5ce1e6] h-auto min-h-11 w-full whitespace-normal text-center font-semibold text-white"
					onClick={() => { push('/portifolio') }}
				>
					{t(`Portifolio`, 'backToPortifolio')}
				</Button>
			</div>
		)
	}

	const portifolio = filteredPortifolio[0]

	if (!portifolio) {
		throw new Error('Portifolio not found')
	}

	return (
		<>
			{filteredPortifolio.map((portifolio) => (
				<section key={portifolio.id} className="flex w-full min-w-0 flex-col items-center justify-center text-[#d9d9d9]">
					<ScrollReveal className="my-14 flex w-full min-w-0 flex-col items-center justify-center gap-6 px-4">
						<h1 className="font-bold text-[28px] md:text-[36px] xl:text-[48px] break-words text-center">{t(`${portifolio.translate}`, 'title')}</h1>
						<div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
							<motion.div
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
									asChild
									className="group bg-gradient-to-r from-[#8c52ff] to-[#5ce1e6] hover:from-[#5271ff] hover:to-[#5271ff] h-auto min-h-11 max-w-full whitespace-normal px-4 py-3 text-base font-semibold text-white sm:px-12 sm:text-lg rounded-xl shadow-[0_4px_24px_rgba(82,113,255,0.4)]"
								>
									<a href={portifolio.link} target="_blank" rel="noopener noreferrer">
										{t('Portifolio', 'accessSite')}
										<ExternalLink className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
									</a>
								</Button>
							</motion.div>
							{portifolio.appStoreLink && (
								<Button
									asChild
									className="group h-auto min-h-11 max-w-full whitespace-normal rounded-xl border border-[#5ce1e6] bg-[#151922] px-4 py-3 text-base font-semibold text-white hover:bg-[#253044] sm:px-8 sm:text-lg"
								>
									<a href={portifolio.appStoreLink} target="_blank" rel="noopener noreferrer">
										{t('starbloomValley', 'appStore')}
										<ExternalLink className="ml-2 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
									</a>
								</Button>
							)}
						</div>
					</ScrollReveal>
					<div className="flex w-full min-w-0 flex-col items-center justify-center gap-8 bg-[#151922] px-4 pb-12 sm:px-6 lg:gap-10">
						<ScrollReveal className="flex w-full max-w-5xl min-w-0 flex-col items-center justify-center gap-6 py-10 lg:flex-row lg:gap-12 lg:py-16">
							<div className="relative aspect-[3/2] w-full min-w-0 max-w-[320px]">
								<Image src={portifolio.image} alt={t(`${portifolio.translate}`, 'title')} fill sizes="(max-width: 640px) 90vw, 500px" className="object-contain"></Image>
							</div>
							<p className="text-lg max-w-md lg:max-w-xs">{t(`${portifolio.translate}`, 'description')}</p>
						</ScrollReveal>
						<StaggerContainer className="grid w-full max-w-5xl min-w-0 grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
							<StaggerItem className="col-span-1 flex h-full min-w-0 flex-col justify-between">
								<div className="flex flex-col gap-5 justify-center items-center border-2 border-[#8c52ff] mb-5 h-full break-words rounded-xl p-4 sm:p-8">
									<h2 className="text-[32px] text-white font-bold">{t(`Portifolio`, 'challenge')}</h2>
									<p>
										{t(`${portifolio.translate}`, 'challenge')}
									</p>
								</div>
								<div className="bg-gradient-to-br from-[#8c52ff] to-[#5ce1e6] rounded-xl p-5"></div>
							</StaggerItem>
							<StaggerItem className="relative col-span-1 flex h-full min-w-0 flex-col break-words rounded-md border-2 border-[#5ce1e6] p-4 sm:p-5 lg:col-span-2">
								<div className="flex flex-col gap-5 justify-center items-start h-full sm:px-5">
									<h3 className="text-[32px] text-white font-bold">{t(`Portifolio`, 'whatsdone')}</h3>
									<div>
										{t(`${portifolio.translate}`, 'whatsdone')}
									</div>
								</div>
							</StaggerItem>
						</StaggerContainer>
						<StaggerContainer className="grid w-full max-w-5xl min-w-0 grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
							<StaggerItem className="relative col-span-1 flex h-full min-w-0 flex-col break-words rounded-md border-2 border-[#5ce1e6] p-4 sm:p-5 lg:col-span-2 order-2 lg:order-1">
								<div className="flex flex-col gap-5 justify-center items-start h-full py-6 sm:px-5 sm:py-10">
									<h3 className="text-[32px] text-white font-bold">{t(`Portifolio`, 'solution')}</h3>
									<div>
										{t(`${portifolio.translate}`, 'solution')}
									</div>
								</div>
							</StaggerItem>
							<StaggerItem className="col-span-1 flex h-full min-w-0 flex-col justify-between order-1 lg:order-2">
								<div className="bg-gradient-to-l from-[#8c52ff] to-[#5ce1e6] rounded-xl h-full p-5"></div>
							</StaggerItem>
						</StaggerContainer>
					</div>
					{portifolio.image2 && (
						<ScrollReveal variants={scaleIn} className="my-[5%] flex w-full justify-center px-4 sm:px-6">
							<div className="flex w-full max-w-5xl justify-center rounded-xl bg-gradient-to-l from-[#8c52ff] to-[#5ce1e6] px-4 py-8 sm:px-8 lg:py-20">
								<div className="relative aspect-[2/1] w-full min-w-0 max-w-[500px]">
									<Image src={portifolio.image2} alt={t(`${portifolio.translate}`, 'title')} fill sizes="(max-width: 640px) 90vw, 500px" className="object-contain"></Image>
								</div>
							</div>
						</ScrollReveal>
					)}
					<ScrollReveal className="my-[5%] flex w-full max-w-5xl min-w-0 flex-col items-start justify-center gap-6 px-4 py-8 sm:flex-row sm:gap-10 sm:px-6">
						<div className="text-white max-w-xs">
							<h3 className="text-[36px] font-bold mb-5 leading-10">{t(`contact`, 'goDevelopYourProject')}</h3>
						</div>
						<div className="flex flex-col gap-5 max-w-xs">
							<p>{t(`contact`, 'ContatoAbout')}</p>
							<Button
								className="bg-gradient-to-r from-[#8c52ff] to-[#5ce1e6] hover:bg-gradient-to-tr hover:from-[#8c52ff] hover:to-[#5ce1e6] h-auto min-h-11 w-full whitespace-normal text-center font-semibold text-white"
								onClick={() => { push('/contato') }}
							>
								{t(`contact`, 'sendSolicitation')}
							</Button>
						</div>
					</ScrollReveal>
				</section>
			))}
		</>
	)
}
