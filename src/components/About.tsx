import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './sectionAnimations.css';

function About() {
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
      className={`py-12 bg-white overflow-hidden transition-all duration-1000 ${
        visible ? 'show' : ''
      }`}
    >
      <div className="w-full px-5 lg:px-16 xl:px-28">
        <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-4">
          {/* LEFT: title + paragraph */}
          <div className={`text-part ${visible ? 'animate-left' : ''}`}>
            <h2
              className="font-medium text-xl sm:text-xl md:text-3xl leading text-start 
                border-s-4 border-[#3E841D] border-solid ps-2"
            >
              <span className="block">{t('about.head')}</span>
            </h2>

            <p className="mt-4 text-sm md:text-base lg:text-2xl font-medium leading-[160%] text-start">
              {t('about.title')}
            </p>

            <p className="mt-4 text-sm md:text-base leading-[160%] text-start">
              {t('about.paragraph')}
            </p>
            <p className="mt-4 text-sm md:text-base lg:text-2xl font-medium leading-[160%] text-start">
              {t('about.title2')}
            </p>

            <p className="mt-4 text-sm md:text-base leading-[160%] text-start">
              {t('about.paragraph2')}
            </p>
            <p className="mt-1 text-sm md:text-base text-start">
              {t('about.paragraph3')}
            </p>
          </div>

          {/* RIGHT: image */}
          <div className={`relative w-full aspect-[4/3] overflow-hidden rounded-2xl image-part ${visible ? 'animate-right' : ''}`}>
            <img
              src="/servicesbanner.png"
              alt="Visa success"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
