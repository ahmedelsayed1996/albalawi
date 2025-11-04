import { useTranslation } from "react-i18next";
import useCurrentLang from "../hooks/useCurrentLang";
import React, { useState, useEffect } from "react";
import "./sectionAnimations.css";

function Services() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const { t } = useTranslation();
  const language = useCurrentLang();

  const faqItems = [
    { title: t("services.title"), content: t("services.prev") },
    { title: t("services.title2"), content: t("services.prev2") },
    { title: t("services.title3"), content: t("services.prev3") },
    { title: t("services.title4"), content: t("services.prev4") },
    { title: t("services.title5"), content: t("services.prev5") },
    { title: t("services.title6"), content: t("services.prev6") },
    { title: t("services.title7"), content: t("services.prev7") },
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex((prev) => (prev === index ? -1 : index));
  };


  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in-left, .fade-in-right");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    });
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="flex justify-between gap-10 px-10 lg:px-20 xl:px-28 py-12 max-sm:px-[25px] xl:py-16 my-0 max-md:flex-col bg-white">
      {/* الصورة والعنوان */}
      <div className="flex flex-col flex-1 gap-2 max-md:w-full fade-in-left">
        <div className="flex w-full">
          <div className="font-medium text-xl sm:text-xl md:text-3xl leading text-start border-s-4 border-[#3E841D] border-solid ps-2">
            {t("navbar.services")}
          </div>
        </div>

        <img
          src="/servicesbanner.png"
          width={800}
          height={500}
          alt="flag"
          className="mt-9 h-[600px] w-[811px]"
        />
      </div>

      {/* الـ Accordion Cards */}
      <div className="flex flex-col flex-1 gap-5 max-md:w-full fade-in-right">
        {faqItems.map((item, index) => {
          const isOpen = index === activeIndex;
          return (
            <div
              key={index}
              className={`overflow-hidden relative bg-white rounded-2xl border border-solid border-zinc-100 transition-all duration-300`}
            >
              <div className="absolute -top-5 right-2 rounded-3xl bg-slate-100 h-[101px] rotate-[-134deg] w-[52px]" />
              <div className="relative px-10 py-8 max-sm:p-5">
                <div className="text-base font-bold tracking-wide text-zinc-900 pr-16 line-clamp-2">
                  {item.title}
                </div>

                <div
                  className="flex absolute justify-center items-center px-0 pt-2 pb-1.5 bg-white rounded-3xl shadow-sm h-[42px] right-[30px] top-[25px] w-[42px] max-sm:right-[30px] cursor-pointer"
                  onClick={() => toggleAccordion(index)}
                >
                  {isOpen ? (
                    <svg width="13" height="28" viewBox="0 0 13 28" fill="none">
                      <path d="M1 14h11v1H1v-1z" fill="#0F172A" />
                    </svg>
                  ) : (
                    <svg width="13" height="28" viewBox="0 0 13 28" fill="none">
                      <path d="M6 8v6H0v1h6v6h1v-6h6v-1H7V8H6z" fill="#0F172A" />
                    </svg>
                  )}
                </div>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen ? "max-h-[500px] mt-7" : "max-h-0"
                  }`}
                >
                  <div className="text-base tracking-wide leading-6 text-neutral-400 max-sm:w-full">
                    {item.content}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Services;
