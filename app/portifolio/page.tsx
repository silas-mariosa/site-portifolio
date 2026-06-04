'use client'

import Portifolios from "@/components/portifolios"
import { useTranslations } from "@/hooks/useTranslations"
import portifolio from "@/lib/portifolios.json"
import ScrollReveal from "@/components/animations/scroll-reveal"
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container"
import { fadeUp } from "@/lib/animations"


export default function Portifolio() {
    const { t } = useTranslations()

    return (
        <section className="text-white">
            <ScrollReveal>
                <div className="flex flex-col p-2 text-white mx-[5%] md:mx-[10%] xl:mx-[25%] my-5 gap-4">
                    <StaggerContainer className="flex flex-col justify-center items-center gap-2">
                        <StaggerItem variants={fadeUp}>
                            <h1 className="text-center text-4xl font-bold uppercase">{t('portifolioPage', 'Title')}</h1>
                        </StaggerItem>
                        <StaggerItem variants={fadeUp}>
                            <h2 className="text-center text-4xl text-[#5271ff] font-light">MARIOSA TECH</h2>
                        </StaggerItem>
                    </StaggerContainer>
                    <StaggerContainer className="flex flex-col gap-4">
                        <StaggerItem variants={fadeUp}>
                            <p className="text-md">
                                {t('portifolioPage', 'texto1')}
                            </p>
                        </StaggerItem>
                        <StaggerItem variants={fadeUp}>
                            <p>
                                {t('portifolioPage', 'texto2')}
                            </p>
                        </StaggerItem>
                    </StaggerContainer>
                </div>
            </ScrollReveal>
            <Portifolios data={portifolio} isHome={false} />
        </section>
    )
}
