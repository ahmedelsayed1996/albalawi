import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources: {
      en: {
        translation: {
          navbar: { home: "Home", about: "About-Us", contact: "Contact-Us", services: "Our Services", vision: "Vision and Mission", btn: "Appointment" },
          hero: {
            head: "Feisal Al-Balawi Law Firm is one of the leading legal offices in the Kingdom of Saudi Arabia. The firm brings together a team of qualified lawyers and consultants dedicated to providing comprehensive and professional legal solutions that meet the needs of individuals, corporations, and government entities",
            prev: "Book Your Consultation Now",
            head2: "Feisal Al-Balawi Law Firm and Notarization",
            head3: "Established Legal Expertise with a Renewed Professional Vision"
          },
          about: {
            head: "About Us",
            title: "Office Introduction",
            paragraph: "Feisal Al-Balawi Law Firm and Notarization was established in 2016 in Riyadh to provide comprehensive legal services for individuals and businesses across the Kingdom.The firm comprises a team of competent and experienced lawyers and legal consultants across various branches of law. This diversity has enabled the firm to build a broad knowledge base, allowing it to deliver tailored legal solutions that meet client needs with the highest levels of quality and accuracy",
            title2: "Our Work Philosophy",
            paragraph2: "We believe that trust is the foundation of every client relationship, and that successful legal work depends on professionalism, confidentiality, and attention to detail.",
            paragraph3: "Therefore, we strive to deliver every service with a spirit of commitment and an institutional approach that balances legal expertise with technological advancement"
          },
          services: {
            title: "Legal Consultations",
            title2: "Pleading before judicial authorities",
            title3: "Preparing legal studies",
            title4: "Preparing statements of claim and objection",
            title5: "Drafting and reviewing contracts",
            title6: "Documentation and Real Estate Registration Services",
            title7: "Arbitration and Dispute Resolution",
            prev: "Providing accurate legal and Sharia advice in various disciplines, supported by deep experience and a comprehensive understanding of Saudi regulations.",
            prev2: "Representing clients before courts of all levels and relevant committees, drafting legal memoranda, and following up on cases until final judgments are issued.",
            prev3: "Analyzing relevant issues and regulations to prepare in-depth legal studies that contribute to supporting legal decisions and procedures.",
            prev4: "Drafting statements of claim, objection and legal pleadings with high efficiency in accordance with the requirements of the judicial authorities.",
            prev5: "Preparing, drafting, and reviewing all types of contracts and agreements in a way that preserves the rights of the parties and reduces legal risks.",
            prev6: `Providing documentation services approved by the Ministry of Justice and the General Authority for Real Estate 
            • Notarization of powers of attorney, declarations, and contracts 
            • Notarization of company contracts, mortgages, and commercial agreements.
            • Electronic notarization services through judicial platforms.• Real estate registration.`,
            prev7: "Providing arbitration and legal mediation services to resolve commercial and civil disputes in a professional and fast manner.",
          },
          values: {
            title: "Our Core Values",
            head: "Professionalism",
            head2: "Integrity",
            head3: "Credibility",
            head4: "Creativity",
            head5: "Responsibility",
            head6: "Sound Understanding",
            head7: "Excellence",
            head8: "Confidentiality",
            prev: "Performing work according to the highest legal standards and best practices.",
            prev2: "A complete commitment to transparency and honesty in every procedure or consultation.",
            prev3: "Mutual trust between the client and the firm is a fundamental pillar of every relationship.",
            prev4: "Developing practical and effective legal solutions tailored to each case.",
            prev5: "Taking full responsibility towards clients and the community.",
            prev6: "Accurately understanding client needs and providing appropriate solutions.",
            prev7: "Continuously striving to deliver service that exceeds expectations.",
            prev8: "Complete protection of client data and information.",
          },
          motto: {
            head: "Our Motto",
            prev: "Exceeding Client Expectations."
          },
          vision: {
            head: "Our Vision & Mission",
            prev: "Building a foundation of trust, innovation, and integrity in legal services across the Kingdom.",
            title: "Vision",
            parag: "To be Leading Legal Destination in the Kingdom of Saudi Arabia by offering Innovative, Efficient, and High-Quality Legal Service that Meet our clients’ Aspirations for Justice and Rights Protection.",
            title2: "Mission",
            parag2: "We aim to build a legacy of credibility and integrity in delivering legal services that reinforce client confidence in their legal representatives, while promoting social responsibility and spreading legal awareness.",
          },
          objectives: {
            head: "Our Objectives",
            title: "Professionalism",
            title2: "Client Trust",
            title3: "Confidentiality",
            title4: "Team Expertise",
            title5: "Legal Development",
            prev: "Provide Professional Legal Services within Defined Timelines and fair Costs",
            prev2: "Earn client trust through commitment, transparency, and honesty.",
            prev3: "Ensure complete confidentiality at all stages.",
            prev4: "Leverage team expertise to achieve client satisfaction.",
            prev5: "Develop legal practices in line with digital transformation.",
          },
          appointment: {
            head: "Appointments and Consultations",
            head2: " Clients can book a legal consultation appointment via phone or in person.",
            head3: "In-Person Consultation Available",
            head4: "Book Appointment",
          },
          team: {
            head: "Our Teams",
            prev: "Our team consists of a select group of licensed lawyers and legal consultants accredited by the Ministry of Justice and the Saudi Bar Association. They bring specialized expertise in commercial, civil, administrative, and real estate law. We believe our success is rooted in teamwork, competence, and a shared commitment to the pursuit of justice."
          },
          footer: {
            prev: "Since its establishment in 2016 in Riyadh, Feisal Al-Balawi Law Firm and Notarization has been redefining the concept of legal services by combining professionalism, integrity, and innovation",
            head: "Feisal Al-Balawi Law Firm and Notarization",
            head2: "Licensed Lawyers & Legal Consultants",
            head3: "Riyadh, Saudi Arabia – Anas Bin Malik Road – Al Narjis District",
            head4: "© 2025 Feisal Al-Balawi Law Firm and Notarization. All Rights Reserved.",
          }
        }
      },
      ar: {
        translation: {
          navbar: { home: "الرئيسة", about: "من نحن", contact: "تواصل معنا", services: "خدماتنا", vision: "رؤيتنا", btn: "احجز ميعاد" },
          hero: {
            head: "مكتب فيصل البلوي للمحاماة من المكاتب القانونية الرائدة في المملكة العربية السعودية. يضم المكتب فريقًا من المحامين والمستشارين المؤهلين، ملتزمين بتقديم حلول قانونية شاملة ومهنية تلبي احتياجات الأفراد والشركات والجهات الحكومية",
            prev: "احجز استشارتك الآن",
            head2: "مكتب فيصل البلوي للمحاماة والتوثيق",
            head3: "خبرة قانونية راسخة برؤية مهنية متجددة"
          },
          about: {
            head: "نبذة عنا",
            title: "نبذة عن المكتب",
            paragraph: "تأسس مكتب فيصل بن سليمان البلوي للمحاماة والتوثيق عام 2016م بمدينة الرياض، لتقديم خدمات قانونية متكاملة لقطاع الأفراد والأعمال في جميع أنحاء المملكة. يضم المكتب فريقًا من المحامين والمستشارين ذوي الكفاءة والخبرة في مختلف فروع القانون، مما مكّنه من بناء قاعدة معرفية واسعة تُسهم في إيجاد حلول قانونية متعددة تناسب احتياجات العملاء وتحقق مصالحهم بأعلى درجات الجودة والدقة.",
            title2: "فلسفة عملنا",
            paragraph2: "نؤمن بأن الثقة أساس كل علاقة مع العميل، وأن العمل القانوني الناجح يعتمد على الاحترافية والسرية والاهتمام بالتفاصيل.",
            paragraph3: "لذلك، نسعى جاهدين لتقديم كل خدمة بروح الالتزام ونهج مؤسسي يوازن بين الخبرة القانونية والتقدم التكنولوجي"
          },
          services: {
            title: "الاستشارات القانونية",
            title2: "الترافع أمام الجهات القضائية",
            title3: "إعداد الدراسات القانونية",
            title4: "إعداد لوائح الدعاوى والاعتراضات",
            title5: "صياغة ومراجعة العقود",
            title6: "خدمات التوثيق والتسجيل العقاري",
            title7: "التحكيم وفض المنازعات",
            prev: "تقديم استشارات قانونية وشرعية دقيقة في مختلف التخصصات، مدعومة بخبرة عميقة وفهم شامل للأنظمة السعودية",
            prev2: "تمثيل العملاء أمام المحاكم بجميع درجاتها واللجان المختصة، وصياغة المذكرات القانونية، ومتابعة القضايا حتى صدور الأحكام النهائية",
            prev3: "تحليل القضايا والأنظمة ذات الصلة لإعداد دراسات قانونية معمقة تُسهم في دعم القرارات والإجراءات القانونية",
            prev4: "صياغة لوائح الدعاوى والاعتراضات والمذكرات القانونية بكفاءة عالية وفقًا لمتطلبات الجهات القضائية",
            prev5: "إعداد وصياغة و مراجعة جميع أنواع العقود والاتفاقيات بما يحفظ حقوق الأطراف ويقلل من المخاطر القانونية",
            prev6: `تقديم خدمات التوثيق المعتمدة من وزارة العدل والهيئة العامة للعقارات.
• توثيق الوكالات والإقرارات والعقود.
• توثيق عقود الشركات والرهون العقارية والاتفاقيات التجارية.
• خدمات التوثيق الإلكتروني عبر المنصات القضائية. • تسجيل العقارات.`,
            prev7: "تقديم خدمات التحكيم والوساطة القانونية لحل النزاعات التجارية والمدنية بشكل احترافي وسريع.",
          },
          values: {
            title: "قيمنا الأساسية",
            head: "المهنية",
            head2: "النزاهة",
            head3: "المصداقية",
            head4: "الإبداع ",
            head5: "المسؤولية",
            head6: "الفهم السليم",
            head7: "التميز",
            head8: "السرية",
            prev: "أداء العمل وفق أعلى المعايير القانونية والممارسات المتعارف عليها.",
            prev2: "التزام كامل بالشفافية والأمانة في كل إجراء أو استشارة.",
            prev3: "الثقة المتبادلة بين العميل والمكتب ركيزة أساسية في كل علاقة.",
            prev4: "ابتكار حلول قانونية عملية وفعالة تتناسب مع كل حالة.",
            prev5: "تحمل كامل المسؤولية تجاه العملاء والمجتمع.",
            prev6: "استيعاب دقيق لاحتياجات العملاء وتقديم حلول مناسبة.",
            prev7: "السعي الدائم لتقديم خدمة تفوق التوقعات.",
            prev8: "حماية تامة لبيانات ومعلومات العملاء.",
          },
          motto: {
            head: "شعارنا",
            prev: "نتجاوز توقعات عملائنا"
          },
          vision: {
            head: "رؤيتنا  & رسالتنا ",
            prev: "بناء أسس الثقة والابتكار والنزاهة في الخدمات القانونية في جميع أنحاء المملكة.",
            title: "رؤيتنا ",
            parag: "أن نكون الوجهة القانونية الأولى في المملكة العربية السعودية، من خلال تقديم خدمات نوعية متطورة، تتّسم بالاحتراف والكفاءة والابتكار، وتواكب تطلعات عملائنا نحو العدالة وحماية الحقوق.",
            title2: "رسالتنا ",
            parag2: "نهدف إلى بناء إرثٍ من المصداقية والنزاهة في تقديم الخدمات القانونية، يرسّخ ثقة العملاء في ممثليهم القانونيين. كما نلتزم بالمساهمة المجتمعية عبر نشر الوعي القانوني وتعزيز الثقافة الحقوقية، انسجامًا مع قيم العدالة التي نؤمن بها. ",
          },
          objectives: {
            head: "أهدافنا",
            title: "الاحترافية",
            title2: "ثقة العميل",
            title3: "السرية",
            title4: "خبرة الفريق",
            title5: "التطوير القانوني",
            prev: "	تقديم خدمات قانونية احترافية ضمن أطر زمنية محددة وبتكلفة عادلة.",
            prev2: "	كسب ثقة العملاء من خلال الالتزام، الشفافية، والمصداقية.",
            prev3: "	ضمان السرية التامة في جميع مراحل التعامل.",
            prev4: "	تسخير جهود فريق العمل لخدمة العملاء وتحقيق أعلى درجات الرضا.",
            prev5: "	تطوير أساليب العمل القانونية بما يواكب التحول الرقمي في الخدمات العدلية.",
          },
          appointment: {
            head: "المواعيد والاستشارات",
            head2: "يمكن للعملاء حجز موعد استشارة قانونية عبر الهاتف أو شخصيًا.",
            head3: "الاستشارة الشخصية متاحة",
            head4: "حجز موعد",
          },
          team: {
            head: "فريق العمل ",
            prev: "يتكوّن فريق المكتب من نخبة من المحامين والمستشارين المرخصين لدى وزارة العدل والهيئة السعودية للمحامين، يتميزون بخبرة قانونية متخصصة في القضايا التجارية، المدنية، الإدارية، والعقارية. نؤمن بأن نجاحنا يقوم على العمل الجماعي، الكفاءة، والالتزام برسالة العدالة."
          },
          footer: {
            prev: "منذ تأسيسها عام ٢٠١٦ في الرياض، أعادت شركة فيصل البلوي للمحاماة والتوثيق تعريف مفهوم الخدمات القانونية من خلال الجمع بين الاحترافية والنزاهة والابتكار",
            head: "شركة فيصل البلوي للمحاماة والتوثيق",
            head2: "محامون ومستشارون قانونيون مرخصون",
            head3: "الرياض، المملكة العربية السعودية - طريق أنس بن مالك - حي النرجس",
            head4: "© ٢٠٢٥ شركة فيصل البلوي للمحاماة والتوثيق. جميع الحقوق محفوظة",
          }
        }
      }
    },
    lng: "en",
    fallbacklang: "en",
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;