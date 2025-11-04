import React from 'react'
import { useTranslation } from 'react-i18next';

function Teams() {
        const { t, i18n } = useTranslation();
    
    return (
        <div className='bg-neutral-50 px-10 lg:px-20 xl:px-28 py-12  max-sm:px-[25px] xl:py-16'>
            <div className="flex flex-col gap-4 items-start w-full pb-8">
                <div className="py-0 pr-1 ps-2.5 font-medium text-4xl border-solid border-s-[5px] border-s-[#3E841D] text-zinc-900">
                    {t("team.head")}
                </div>
                <p className='text-2xl '>{t("team.prev")}</p>
            </div>
        </div>
    )
}

export default Teams
