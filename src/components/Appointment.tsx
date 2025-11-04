import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './sectionAnimations.css';

function Appointment() {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-12 bg-neutral-50 overflow-hidden transition-all duration-1000"
    >
      <div className="w-full px-5 lg:px-16 xl:px-28">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* LEFT: image */}
          <div
            className={`relative overflow-hidden rounded-2xl image-part ${
              visible ? 'animate-right' : ''
            }`}
          >
            <img
              src="/servicesbanner.png"
              alt="Visa success"
              className="w-80 h-76 object-cover rounded-2xl"
            />
          </div>

          {/* RIGHT: text */}
          <div
            className={`w-full md:w-5/6 text-part ${
              visible ? 'animate-left' : ''
            }`}
          >
            <h2
              className="font-medium text-xl sm:text-xl md:text-3xl leading text-start 
                border-s-4 border-[#3E841D] border-solid ps-2"
            >
              <span className="block">{t('appointment.head')}</span>
            </h2>

            <p className="my-4 text-sm md:text-base lg:text-2xl font- leading-[160%] text-start">
              {t('appointment.head2')}
            </p>

            {/* phone */}
            <div className="flex gap-2 items-center">
              <svg
                width="16"
                height="16"
                viewBox="0 0 19 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.7388 14.1636C18.5716 15.4339 17.9477 16.6 16.9837 17.4439C16.0196 18.2879 14.7813 18.7521 13.5 18.7498C6.05626 18.7498 8.4831e-06 12.6936 8.4831e-06 5.24981C-0.00228837 3.96852 0.461903 2.73021 1.30588 1.76615C2.14986 0.802093 3.31592 0.178223 4.58626 0.0110603C4.9075 -0.0281638 5.2328 0.0375558 5.51362 0.198409C5.79444 0.359262 6.0157 0.606621 6.14438 0.90356L8.12438 5.32387V5.33512C8.2229 5.56242 8.26359 5.81059 8.24282 6.05744C8.22204 6.3043 8.14044 6.54217 8.00532 6.74981C7.98845 6.77512 7.97063 6.79856 7.95188 6.822L6.00001 9.13575C6.7022 10.5626 8.1947 12.042 9.64032 12.7461L11.9222 10.8045C11.9446 10.7857 11.9681 10.7681 11.9925 10.752C12.2 10.6136 12.4387 10.5292 12.687 10.5062C12.9353 10.4833 13.1854 10.5227 13.4147 10.6207L13.4269 10.6264L17.8434 12.6054C18.1409 12.7337 18.3889 12.9547 18.5503 13.2356C18.7116 13.5164 18.7778 13.842 18.7388 14.1636Z"
                  fill="black"
                />
              </svg>
              <span className="text-lg">0582844428</span>
            </div>

            {/* email */}
            <div className="flex gap-2 items-center">
              <svg
                width="18"
                height="15"
                viewBox="0 0 20 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.75 0H0.75C0.551088 0 0.360322 0.0790178 0.21967 0.21967C0.0790176 0.360322 0 0.551088 0 0.75V13.5C0 13.8978 0.158035 14.2794 0.43934 14.5607C0.720644 14.842 1.10218 15 1.5 15H18C18.3978 15 18.7794 14.842 19.0607 14.5607C19.342 14.2794 19.5 13.8978 19.5 13.5V0.75C19.5 0.551088 19.421 0.360322 19.2803 0.21967C19.1397 0.0790178 18.9489 0 18.75 0ZM7.00406 7.5L1.5 12.5447V2.45531L7.00406 7.5ZM8.11406 8.51719L9.23906 9.55312C9.37743 9.68014 9.55842 9.75062 9.74625 9.75062C9.93408 9.75062 10.1151 9.68014 10.2534 9.55312L11.3784 8.51719L16.8159 13.5H2.67844L8.11406 8.51719ZM12.4959 7.5L18 2.45438V12.5456L12.4959 7.5Z"
                  fill="black"
                />
              </svg>
              <span className="text-lg">faisal@albalawi.sa</span>
            </div>

            {/* address */}
            <div className="flex gap-2 items-center">
              <svg
                width="16"
                height="20"
                viewBox="0 0 18 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16.5 1.5H14.25V0.75C14.25 0.551088 14.171 0.360322 14.0303 0.21967C13.8897 0.0790176 13.6989 0 13.5 0C13.3011 0 13.1103 0.0790176 12.9697 0.21967C12.829 0.360322 12.75 0.551088 12.75 0.75V1.5H5.25V0.75C5.25 0.551088 5.17098 0.360322 5.03033 0.21967C4.88968 0.0790176 4.69891 0 4.5 0C4.30109 0 4.11032 0.0790176 3.96967 0.21967C3.82902 0.360322 3.75 0.551088 3.75 0.75V1.5H1.5C1.10218 1.5 0.720644 1.65804 0.43934 1.93934C0.158035 2.22064 0 2.60218 0 3V18C0 18.3978 0.158035 18.7794 0.43934 19.0607C0.720644 19.342 1.10218 19.5 1.5 19.5H16.5C16.8978 19.5 17.2794 19.342 17.5607 19.0607C17.842 18.7794 18 18.3978 18 18V3C18 2.60218 17.842 2.22064 17.5607 1.93934C17.2794 1.65804 16.8978 1.5 16.5 1.5ZM11.25 13.5H9.75V15C9.75 15.1989 9.67098 15.3897 9.53033 15.5303C9.38968 15.671 9.19891 15.75 9 15.75C8.80109 15.75 8.61032 15.671 8.46967 15.5303C8.32902 15.3897 8.25 15.1989 8.25 15V13.5H6.75C6.55109 13.5 6.36032 13.421 6.21967 13.2803C6.07902 13.1397 6 12.9489 6 12.75C6 12.5511 6.07902 12.3603 6.21967 12.2197C6.36032 12.079 6.55109 12 6.75 12H8.25V10.5C8.25 10.3011 8.32902 10.1103 8.46967 9.96967C8.61032 9.82902 8.80109 9.75 9 9.75C9.19891 9.75 9.38968 9.82902 9.53033 9.96967C9.67098 10.1103 9.75 10.3011 9.75 10.5V12H11.25C11.4489 12 11.6397 12.079 11.7803 12.2197C11.921 12.3603 12 12.5511 12 12.75C12 12.9489 11.921 13.1397 11.7803 13.2803C11.6397 13.421 11.4489 13.5 11.25 13.5ZM1.5 6V3H3.75V3.75C3.75 3.94891 3.82902 4.13968 3.96967 4.28033C4.11032 4.42098 4.30109 4.5 4.5 4.5C4.69891 4.5 4.88968 4.42098 5.03033 4.28033C5.17098 4.13968 5.25 3.94891 5.25 3.75V3H12.75V3.75C12.75 3.94891 12.829 4.13968 12.9697 4.28033C13.1103 4.42098 13.3011 4.5 13.5 4.5C13.6989 4.5 13.8897 4.42098 14.0303 4.28033C14.171 4.13968 14.25 3.94891 14.25 3.75V3H16.5V6H1.5Z"
                  fill="black"
                />
              </svg>
              <span className="text-lg">{t('appointment.head3')}</span>
            </div>

            <button className="bg-[#3E841D] rounded text-white py-2.5 px-9 mt-5 cursor-pointer">
              {t('appointment.head4')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Appointment;
