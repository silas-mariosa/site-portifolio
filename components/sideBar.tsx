'use client'

import { BriefcaseBusiness, CircleFadingPlus, HouseIcon, Menu, PhoneIcon, ShieldXIcon, TvMinimalPlay } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "./ui/sheet";
import { Button } from "./ui/button";
import Image from "next/image";
import { useTranslations } from "@/hooks/useTranslations";
import Language from "./language";
import { useRouter } from "next/navigation";

export default function AppSidebar() {
	const { t } = useTranslations()
	const { push } = useRouter()

	const buttons = [
		{
			id: Math.random(),
			label: t('sideBar', 'home'),
			href: "/#home",
			icon: <HouseIcon className="text-white w-10 h-10" />,
		},
		{
			id: Math.random(),
			label: t('sideBar', 'atributos'),
			href: "/#atributos",
			icon: <CircleFadingPlus className="text-white w-10 h-10" />,
		},
		{
			id: Math.random(),
			label: t('sideBar', 'portifolio'),
			href: "/#portifolios",
			icon: <BriefcaseBusiness className="text-white w-10 h-10" />,
		},
		{
			id: Math.random(),
			label: t('sideBar', 'canalYoutube'),
			href: "/#channel",
			icon: <TvMinimalPlay className="text-white w-10 h-10" />,
		},
		{
			id: Math.random(),
			label: t('sideBar', 'contact'),
			href: "/#contato",
			icon: <PhoneIcon className="text-white w-10 h-10" />,
		}
	]

	return (
		<Sheet>
			<SheetTrigger asChild className="p-0 m-0 border-none">
				<Button asChild variant={"ghost"} className="hover:bg-[#8c52ff] hover:text-white">
					<Menu className="text-[#5271ff] w-10 h-10 hover:text-[#cdffd8] mr-2" />
				</Button>
			</SheetTrigger>
			<SheetContent side={"left"} className="bg-[#151922] text-white w-[200px] border-[#8c52ff]">
				<div className="h-screen overflow-y-auto">
					<div className="flex flex-col items-center gap-6">
						<SheetClose>
							<div onClick={() => { push('/') }} className="relative w-[50px] h-[50px] cursor-pointer">
								<Image src="/brand/mariosa-icon-v2.png" alt="Logo Mariosa Tech" fill sizes="50px" className="object-contain"></Image>
							</div>
						</SheetClose>
						<SheetClose>
							<Language />
						</SheetClose>
						<div className="flex flex-col gap-2 mx-[5%]">
							<SheetClose>
								{buttons.map((button) => (
									<Button
										key={button.id}
										variant={"ghost"}
										className="flex flex-row gap-2 text-white hover:text-[#8c52ff] hover:bg-[#151922] bg-[#151922] w-full justify-start border-none">
										{button.icon}
										<a href={button.href}>{button.label}</a>
									</Button>
								))}
								<Button
									variant={"ghost"}
									className="flex flex-row gap-2 text-white hover:text-[#8c52ff] hover:bg-[#151922] bg-[#151922] w-full justify-start border-none"
									onClick={() => { push('/politics') }}
								>
									<ShieldXIcon className="text-white w-10 h-10" />
									{t('sideBar', 'politics')}
								</Button>
							</SheetClose>
						</div>
					</div>
				</div>
			</SheetContent>
		</Sheet>
	);
}