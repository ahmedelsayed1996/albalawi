import React from 'react'
import { useTranslation } from 'react-i18next';

function VisionAndMission() {
    const { t, i18n } = useTranslation();
    return (
        <div className="relative bg-neutral-50 px-10 lg:px-20 xl:px-28 py-12  max-sm:px-[25px] xl:py-16">
            <div className="flex flex-col gap-4 items-center w-full pb-8">
                <div className="py-0 pr-1 ps-2.5 font-medium text-4xl border-solid border-s-[5px] border-s-[#3E841D] text-zinc-900">
                    {t("vision.head")}
                </div>
                <p className='text-2xl font-medium'>{t("vision.prev")}</p>
            </div>
            <div className='flex gap-8 w-full'>
                <div className="bg-white border-t-4 border-[#3E841D] rounded-2xl p-4 w-1/2">
                    <h3 className='text-[#3E841D] text-2xl font-medium  mb-3'>{t("vision.title")}</h3>
                    <p className='text-sm'>{t("vision.parag")}</p>
                </div>
                <div className="bg-white border-t-4 border-[#3E841D] rounded-2xl p-4 w-1/2">
                    <h3 className='text-[#3E841D] text-2xl font-medium mb-3'>{t("vision.title2")}</h3>
                    <p className='text-sm'>{t("vision.parag2")}</p>
                </div>
            </div>

        </div>
    )
}

export default VisionAndMission
