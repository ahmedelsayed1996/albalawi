import React from 'react'
import { useTranslation } from 'react-i18next';

function Appointment() {
    const { t, i18n } = useTranslation();
    return (
        <section className="py-12  bg-white ">
            {/* match page width */}
            <div className="w-full  px-5 lg:px-16 xl:px-28">
                <div className="flex items-center gap-8">
                    {/* <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-4"> */}
                    {/* LEFT: title + paragraph */}
                    <div className="relative overflow-hidden rounded-2xl">
                        <img
                            src="/servicesbanner.png"
                            alt="Visa success"
                            // fill
                            // sizes="(min-width:768px) 50vw, 100vw"
                            className="w-80 h-76"
                        />
                    </div>

                    {/* RIGHT: image */}
                    <div className='w-5/6'>
                        <h2
                            className="font-medium text-xl sm:text-xl md:text-3xl leading text-start 
                                border-s-4 border-[#3E841D] border-solid ps-2">
                            <span className="block">Appointments and Consultations</span>
                        </h2>

                        <p className="mt-4 text-sm md:text-base lg:text-2xl font- leading-[160%] text-start">
                            Clients can book a legal consultation appointment via phone or in person.
                        </p>
                        <div>
                            <span>icon </span>
                            <span> 0582844428</span>
                        </div>
                        <div>
                            <span>icon </span>
                            <span> faisal@albalawi.sa</span>
                        </div>
                        <div>
                            <span>icon </span>
                            <span> In-Person Consultation Available</span>
                        </div>
                        <button className='bg-[#3E841D] rounded text-white py-2.5 px-9 mt-5 cursor-pointer'>Book Appointment</button>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Appointment
