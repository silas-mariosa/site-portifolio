'use client'

import { useTranslations } from "@/hooks/useTranslations"

export default function Footer() {

    const { t } = useTranslations()

    return (
        <footer className=" text-black font-bold flex flex-wrap justify-center gap-x-2 gap-y-1 bg-gradient-to-br from-[#8c52ff] to-[#5ce1e6] p-2 text-center">
            {t('footer', 'title')}
            <a href="https://github.com/MariosaTech" target="_blank" rel="noopener noreferrer" className="hover:text-white">Política de privacidade</a>
        </footer>
    )
}