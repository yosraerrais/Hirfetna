'use strict';

const translations = {
  pageTitle: {
    ar: "حرفتنا — للمهارة الحرفية مكانتها",
    fr: "Hirfetna — Le savoir-faire mérite sa place",
    en: "Hirfetna — Craftsmanship deserves its place",
  },
  description: {
    ar: "تعرّفوا على حرفتنا، مشروع يربط الحرفيين التونسيين بالأفراد والمهنيين الباحثين عن منتجات وخدمات حرفية.",
    fr: "Découvrez Hirfetna, le projet qui rapproche les artisans tunisiens des particuliers et des professionnels à la recherche de créations et de services artisanaux.",
    en: "Meet Hirfetna, a project connecting Tunisian artisans with people and businesses looking for handmade products and craft services.",
  },
  tagline: {
    ar: "فرص جديدة للحرف التونسية",
    fr: "L’artisanat tunisien, connecté aux opportunités.",
    en: "New opportunities for Tunisian craftsmanship",
  },
  skip: {
    ar: "انتقل إلى المحتوى الرئيسي",
    fr: "Aller au contenu principal",
    en: "Skip to main content",
  },
  homeAria: {
    ar: "حرفتنا، الصفحة الرئيسية",
    fr: "Hirfetna, accueil",
    en: "Hirfetna, home",
  },
  mainNav: {
    ar: "القائمة الرئيسية",
    fr: "Navigation principale",
    en: "Main navigation",
  },
  home: {
    ar: "الرئيسية",
    fr: "Accueil",
    en: "Home",
  },
  about: {
    ar: "عن المشروع",
    fr: "À propos",
    en: "About",
  },
  how: {
    ar: "كيف تعمل المنصة؟",
    fr: "Comment ça marche ?",
    en: "How does it work?",
  },
  values: {
    ar: "قيمنا",
    fr: "Nos valeurs",
    en: "Our values",
  },
  contact: {
    ar: "تواصل معنا",
    fr: "Contactez-nous",
    en: "Contact us",
  },
  heroName: {
    ar: "حرفتنا — ",
    fr: "Hirfetna — ",
    en: "Hirfetna — ",
  },
  heroTitle: {
    ar: "للمهارة الحرفية",
    fr: "Le savoir-faire",
    en: "Craftsmanship",
  },
  heroAccent: {
    ar: "مكانتها",
    fr: "mérite sa place.",
    en: "deserves its place.",
  },
  heroDescription: {
    ar: "تربط حرفتنا الحرفيين التونسيين بالعملاء الباحثين عن منتجات وخدمات حرفية.",
    fr: "Hirfetna met en relation les artisans tunisiens avec des clients à la recherche de créations et de services artisanaux.",
    en: "Hirfetna connects Tunisian artisans with customers looking for handmade products and craft services.",
  },
  discover: {
    ar: "اكتشف المشروع",
    fr: "Découvrir le projet",
    en: "Discover the project",
  },
  workshopAlt: {
    ar: "حرفي ينقش صحنًا نحاسيًا في ورشته بتونس",
    fr: "Artisan gravant une assiette de cuivre dans son atelier à Tunis",
    en: "Artisan engraving a copper plate in his workshop in Tunis",
  },
  ceramicsAlt: {
    ar: "قطع خزفية تونسية مزخرفة",
    fr: "Céramiques tunisiennes aux motifs peints",
    en: "Decorated Tunisian ceramics",
  },
  craftStamp: {
    ar: "صنعة وحرفة",
    fr: "Art et métier",
    en: "Art and craft",
  },
  passion: {
    ar: "صُنع بشغف",
    fr: "Fait avec passion",
    en: "Made with passion",
  },
  heroCaption: {
    ar: "لكل لمسة قيمة",
    fr: "Le geste a de la valeur.",
    en: "Every touch matters.",
  },
  aboutTitle: {
    ar: "نعرّف بمهارات",
    fr: "Donner plus de visibilité",
    en: "Giving more visibility",
  },
  aboutAccent: {
    ar: "الحرفيين التونسيين",
    fr: "aux artisans tunisiens.",
    en: "to Tunisian artisans",
  },
  aboutChallenge: {
    ar: "يمتلك الحرفيون مهارات قيّمة، لكن العثور على عملاء جدد والوصول إلى فرص عمل قد يكون صعبًا.",
    fr: "Les artisans possèdent un savoir-faire précieux, mais trouver de nouveaux clients et accéder à des opportunités professionnelles peut être difficile.",
    en: "Artisans have valuable skills, but finding new customers and work opportunities can be difficult.",
  },
  aboutPlatform: {
    ar: "حرفتنا منصة تسهّل تواصل الحرفيين مع الأفراد والمهنيين.",
    fr: "Hirfetna est une plateforme qui facilite leur mise en relation avec les particuliers et les professionnels.",
    en: "Hirfetna makes it easier for artisans to connect with individuals and businesses.",
  },
  aboutGoal: {
    ar: "هدفنا أن نساعد العملاء في العثور على المهارات الحرفية التي يحتاجون إليها، وأن نبرز قيمة العمل اليدوي.",
    fr: "Notre objectif est de rapprocher les compétences artisanales des besoins des clients et de valoriser le travail fait main.",
    en: "Our goal is to help customers find the craft skills they need and showcase the value of handmade work.",
  },
  processTitle: {
    ar: "كيف تعمل",
    fr: "Comment ça",
    en: "How does",
  },
  processAccent: {
    ar: "المنصة؟",
    fr: "marche ?",
    en: "it work?",
  },
  stepOne: {
    ar: "٠١",
    fr: "01",
    en: "01",
  },
  stepTwo: {
    ar: "٠٢",
    fr: "02",
    en: "02",
  },
  stepThree: {
    ar: "٠٣",
    fr: "03",
    en: "03",
  },
  stepFour: {
    ar: "٠٤",
    fr: "04",
    en: "04",
  },
  publishTitle: {
    ar: "ينشر العميل طلبه",
    fr: "Le client publie",
    en: "The customer posts a request",
  },
  publishText: {
    ar: "يوضّح ما يحتاج إليه، ويختار نوع الطلب، ويضيف التفاصيل اللازمة.",
    fr: "Il décrit son besoin, choisit le type de commande et ajoute les informations nécessaires.",
    en: "They describe what they need, choose an order type and add the relevant details.",
  },
  proposeTitle: {
    ar: "يقدّم الحرفيون عروضهم",
    fr: "Les artisans proposent",
    en: "Artisans send proposals",
  },
  proposeText: {
    ar: "يطّلعون على الطلبات ويقدّمون تصورًا مرئيًا للعمل مع السعر والمدة اللازمة للتنفيذ.",
    fr: "Ils consultent les demandes et préparent une proposition visuelle avec leur prix et leur délai.",
    en: "They review requests and submit a visual proposal with a price and timeline.",
  },
  compareTitle: {
    ar: "يقارن العميل العروض",
    fr: "Le client compare",
    en: "The customer compares proposals",
  },
  compareText: {
    ar: "يطّلع على العروض ويقارن بين الأفكار والأسعار ومدد التنفيذ.",
    fr: "Il découvre les propositions et compare les idées, les prix et les délais.",
    en: "They review the proposals and compare ideas, prices and timelines.",
  },
  realizeTitle: {
    ar: "يبدأ تنفيذ المشروع",
    fr: "Le projet se réalise",
    en: "The work begins",
  },
  realizeText: {
    ar: "يختار العميل حرفيًا ويتفق معه على التفاصيل قبل بدء تنفيذ الطلب.",
    fr: "Le client choisit un artisan et confirme les détails avant la réalisation de la commande.",
    en: "The customer chooses an artisan and confirms the details before work begins.",
  },
  engravingAlt: {
    ar: "حرفي ينقش صحنًا نحاسيًا بالمطرقة في أحد أسواق تونس",
    fr: "Un artisan grave une assiette de cuivre au marteau dans un souk de Tunis",
    en: "An artisan engraving a copper plate with a hammer in a Tunis souk",
  },
  madeWith: {
    ar: "صُنع من",
    fr: "Fait avec",
    en: "Made with",
  },
  heart: {
    ar: "القلب",
    fr: "le cœur",
    en: "heart",
  },
  valuesTitle: {
    ar: "ما",
    fr: "Nos",
    en: "Our",
  },
  valuesAccent: {
    ar: "نؤمن به",
    fr: "valeurs.",
    en: "values",
  },
  craftValueTitle: {
    ar: "إبراز المهارة الحرفية",
    fr: "Valoriser le savoir-faire",
    en: "Recognize craftsmanship",
  },
  craftValueText: {
    ar: "نسلّط الضوء على مهارات الحرفيين التونسيين ومواهبهم وإبداعاتهم.",
    fr: "Mettre en lumière les compétences, les talents et les créations des artisans tunisiens.",
    en: "Showcase the skills, talent and work of Tunisian artisans.",
  },
  opportunitiesTitle: {
    ar: "إتاحة فرص جديدة",
    fr: "Créer des opportunités",
    en: "Create opportunities",
  },
  opportunitiesText: {
    ar: "نسهّل على الحرفيين الوصول إلى عملاء جدد والحصول على طلبات جديدة.",
    fr: "Faciliter l’accès à de nouveaux clients et à de nouvelles commandes.",
    en: "Help artisans reach new customers and secure new orders.",
  },
  creativityTitle: {
    ar: "تشجيع الإبداع",
    fr: "Encourager la créativité",
    en: "Encourage creativity",
  },
  creativityText: {
    ar: "نتيح للحرفيين عرض أفكارهم وإبداعاتهم.",
    fr: "Donner aux artisans la possibilité de proposer leurs idées et leurs créations.",
    en: "Give artisans a place to share their ideas and creations.",
  },
  proximityTitle: {
    ar: "تقريب الحرفيين من عملائهم",
    fr: "Favoriser la proximité",
    en: "Bring artisans and customers closer",
  },
  proximityText: {
    ar: "نجمع الحرفيين والعملاء على منصة يسهل الوصول إليها واستخدامها.",
    fr: "Rapprocher les artisans et les clients grâce à une plateforme accessible et simple.",
    en: "Connect artisans and customers through a platform that is easy to access and use.",
  },
  audienceTitle: {
    ar: "لمن هذه",
    fr: "Pour",
    en: "Who is it",
  },
  audienceAccent: {
    ar: "المنصة؟",
    fr: "qui ?",
    en: "for?",
  },
  audience: {
    ar: "لمن هذه المنصة؟",
    fr: "Pour qui ?",
    en: "Who is it for?",
  },
  artisanHeading: {
    ar: "للحرفيين",
    fr: "Pour les artisans",
    en: "For artisans",
  },
  artisanOrders: {
    ar: "العثور على طلبات جديدة.",
    fr: "Trouver de nouvelles commandes.",
    en: "Find new orders.",
  },
  artisanPortfolio: {
    ar: "عرض أعمالهم.",
    fr: "Présenter leurs réalisations.",
    en: "Showcase their work.",
  },
  artisanCustomers: {
    ar: "توسيع قاعدة عملائهم.",
    fr: "Développer leur clientèle.",
    en: "Grow their customer base.",
  },
  artisanSkills: {
    ar: "إبراز مهاراتهم.",
    fr: "Valoriser leurs compétences.",
    en: "Show what they can do.",
  },
  artisanAlt: {
    ar: "حرفي يصنع صحونًا نحاسية مزخرفة",
    fr: "Artisan fabriquant des assiettes décoratives en cuivre",
    en: "Artisan making decorative copper plates",
  },
  customerHeading: {
    ar: "للعملاء",
    fr: "Pour les clients",
    en: "For customers",
  },
  customerFind: {
    ar: "العثور على حرفيين.",
    fr: "Trouver des artisans.",
    en: "Find artisans.",
  },
  customerPublish: {
    ar: "نشر طلباتهم.",
    fr: "Publier leurs besoins.",
    en: "Post their requests.",
  },
  customerProposals: {
    ar: "تلقّي عروض مختلفة.",
    fr: "Recevoir différentes propositions.",
    en: "Receive different proposals.",
  },
  customerChoose: {
    ar: "اختيار عمل حرفي يناسب توقعاتهم.",
    fr: "Choisir une création adaptée à leurs attentes.",
    en: "Choose a handmade creation that suits their needs.",
  },
  customerAlt: {
    ar: "معروضات من الخزف التونسي المصنوع يدويًا",
    fr: "Étal de céramiques artisanales tunisiennes",
    en: "Display of handmade Tunisian ceramics",
  },
  join: {
    ar: "انضموا إلينا",
    fr: "Rejoignez-nous",
    en: "Join us",
  },
  contactTitle: {
    ar: "لنُنمِّ",
    fr: "Faisons grandir",
    en: "Let’s grow",
  },
  contactAccent: {
    ar: "الحرف التونسية",
    fr: "l’artisanat tunisien",
    en: "Tunisian craftsmanship",
  },
  contactEnd: {
    ar: "معًا",
    fr: "ensemble.",
    en: "together.",
  },
  contactIntro: {
    ar: "هل أنت حرفي أو تبحث عن مهارة حرفية بعينها؟ تساعدك حرفتنا على الوصول إلى الفرص المناسبة.",
    fr: "Vous êtes artisan ou vous recherchez un savoir-faire particulier ? Hirfetna vous rapproche des bonnes opportunités.",
    en: "Are you an artisan or looking for a particular craft skill? Hirfetna connects you with the right opportunities.",
  },
  formName: {
    ar: "الاسم",
    fr: "Nom",
    en: "Name",
  },
  formEmail: {
    ar: "البريد الإلكتروني",
    fr: "Adresse e-mail",
    en: "Email address",
  },
  formMessage: {
    ar: "رسالتك",
    fr: "Votre message",
    en: "Your message",
  },
  formPrepare: {
    ar: "إرسال",
    fr: "Envoyer",
    en: "Send",
  },
  formPrepared: {
    ar: "الرسالة الجاهزة للنسخ",
    fr: "Message prêt à copier",
    en: "Message ready to copy",
  },
footerAbout: {
    ar: 'حِرفة تربط الحرفيين والمهنيين لتعزيز التعاون، وخلق الفرص، وإبراز قيمة الحرف التونسية.',
    fr: 'HIRFA connecte artisans et professionnels pour encourager la collaboration, créer des opportunités et valoriser l’artisanat tunisien.',
    en: 'HIRFA connects artisans and professionals to encourage collaboration, create opportunities, and showcase Tunisian craftsmanship.'
  },
  footerNav: {
    ar: "روابط أسفل الصفحة",
    fr: "Liens de pied de page",
    en: "Footer links",
  },
  backToTop: {
    ar: "العودة إلى أعلى الصفحة",
    fr: "Retour en haut",
    en: "Back to top",
  },
  languageLabel: {
    ar: "لغة الموقع",
    fr: "Langue du site",
    en: "Website language",
  },
  menuOpen: {
    ar: "افتح القائمة",
    fr: "Ouvrir le menu",
    en: "Open menu",
  },
  menuClose: {
    ar: "أغلق القائمة",
    fr: "Fermer le menu",
    en: "Close menu",
  },
  emailBefore: {
    ar: "راسلنا على ",
    fr: "Écrivez-nous à ",
    en: "Email us at ",
  },
  emailAfter: {
    ar: " أو جهّز رسالتك أدناه.",
    fr: " ou préparez votre message ci-dessous.",
    en: " or prepare your message below.",
  },
  contactDemo: {
    ar: "يمكنك تجهيز رسالة لنسخها. سنضيف بيانات التواصل قريبًا.",
    fr: "Vous pouvez préparer un message à copier. Les coordonnées seront ajoutées prochainement.",
    en: "You can prepare a message to copy. Contact details will be added soon.",
  },
  requiredName: {
    ar: "أدخل اسمك.",
    fr: "Indiquez votre nom.",
    en: "Enter your name.",
  },
  requiredEmail: {
    ar: "أدخل عنوان بريدك الإلكتروني.",
    fr: "Indiquez votre adresse e-mail.",
    en: "Enter your email address.",
  },
  requiredMessage: {
    ar: "اكتب رسالتك.",
    fr: "Saisissez votre message.",
    en: "Enter your message.",
  },
  invalidEmail: {
    ar: "أدخل عنوان بريد إلكتروني صالحًا.",
    fr: "Indiquez une adresse e-mail valide.",
    en: "Enter a valid email address.",
  },
  emailSubject: {
    ar: "حرفتنا — رسالة تواصل",
    fr: "Hirfetna — Contact",
    en: "Hirfetna — Contact",
  },
  emailGreeting: {
    ar: "مرحبًا،",
    fr: "Bonjour,",
    en: "Hello,",
  },
  emailSubjectLabel: {
    ar: "الموضوع: ",
    fr: "Objet : ",
    en: "Subject: ",
  },
  emailSend: {
    ar: "يمكنك إرسال الرسالة من تطبيق البريد الإلكتروني.",
    fr: "Vous pouvez envoyer le message depuis votre application de messagerie.",
    en: "You can send the message from your email app.",
  },
  readyToCopy: {
    ar: "رسالتك جاهزة للنسخ.",
    fr: "Votre message est prêt à être copié.",
    en: "Your message is ready to copy.",
  },
  galleryTitle: {
    ar: "أيادٍ ومواهب وحكايات",
    fr: "Des mains, des talents, des histoires.",
    en: "Hands, talents, and stories.",
  },
  galleryClose: {
    ar: "إغلاق الصورة",
    fr: "Fermer la photo",
    en: "Close photo",
  },
  galleryPrevious: {
    ar: "الصورة السابقة",
    fr: "Photo précédente",
    en: "Previous photo",
  },
  galleryNext: {
    ar: "الصورة التالية",
    fr: "Photo suivante",
    en: "Next photo",
  },
  galleryPosition: {
    ar: "الصورة {current} من {total}",
    fr: "Photo {current} sur {total}",
    en: "Photo {current} of {total}",
  },
  galleryCredits: {
    ar: "مصادر الصور وتراخيصها",
    fr: "Crédits et licences des photos",
    en: "Photo credits and licences",
  },
  galleryCreditNote: {
    ar: "تغيّر حجم بعض الصور، وقد يظهر جزء منها فقط في المعرض. تعرض نافذة التكبير الصورة كاملة.",
    fr: "Certaines photos ont été redimensionnées. La galerie peut recadrer leur aperçu. L’agrandissement affiche la photo entière.",
    en: "Some photos have been resized. The gallery may crop their previews. Opening a photo shows the full image.",
  },
  galleryCeramics: {
    ar: "خزف تونسي ملوّن",
    fr: "Céramiques tunisiennes colorées",
    en: "Colourful Tunisian ceramics",
  },
  galleryCopper: {
    ar: "نقش صحن من النحاس",
    fr: "Gravure artisanale sur cuivre",
    en: "Hand engraving a copper plate",
  },
  galleryKilim: {
    ar: "كليم تونسي ملوّن",
    fr: "Kilim tunisien aux bandes colorées",
    en: "Tunisian kilim with colourful stripes",
  },
  gallerySilver: {
    ar: "خلالات فضية تونسية",
    fr: "Fibules tunisiennes en argent",
    en: "Tunisian silver fibulae",
  },
  galleryWeaving: {
    ar: "نسج السجاد التقليدي",
    fr: "Tissage d’un tapis traditionnel",
    en: "Weaving a traditional rug",
  },
  galleryNabeul: {
    ar: "زخرفة صحن في نابل",
    fr: "Décoration d’une assiette à Nabeul",
    en: "Painting a plate in Nabeul",
  },
  faqTitle: {
    ar: "الأسئلة الشائعة",
    fr: "Questions fréquentes",
    en: "Frequently asked questions",
  },
  faqNav: {
    ar: "الأسئلة الشائعة",
    fr: "FAQ",
    en: "FAQ",
  },
  faqWho: {
    ar: "لمن صُمّم مشروع حرفتنا؟",
    fr: "À qui s’adresse Hirfetna ?",
    en: "Who is Hirfetna for?",
  },
  faqWhoAnswer: {
    ar: "للحرفيين التونسيين الذين يرغبون في عرض مهاراتهم وإيجاد طلبات جديدة، وللأفراد والمهنيين الباحثين عن منتجات أو خدمات حرفية.",
    fr: "Le projet s’adresse aux artisans tunisiens qui souhaitent présenter leur travail et trouver de nouvelles commandes, ainsi qu’aux particuliers et aux professionnels à la recherche de créations ou de services artisanaux.",
    en: "It is for Tunisian artisans who want to showcase their work and find new orders, and for people and businesses looking for handmade products or craft services.",
  },
  faqCompare: {
    ar: "كيف يختار العميل عرضًا؟",
    fr: "Comment le client choisit-il une proposition ?",
    en: "How does a customer choose a proposal?",
  },
  faqCompareAnswer: {
    ar: "يقارن العميل الأفكار والأسعار ومدد التنفيذ، ثم يختار حرفيًا ويتفق معه على تفاصيل الطلب.",
    fr: "Le client compare les idées, les prix et les délais, puis choisit un artisan et confirme avec lui les détails de la commande.",
    en: "The customer compares ideas, prices and timelines, then chooses an artisan and agrees the order details with them.",
  },
  faqTiming: {
    ar: "كم تدوم فترة تلقّي العروض؟",
    fr: "Combien de temps peut-on recevoir des offres ?",
    en: "How long can a request receive proposals?",
  },
  faqTimingAnswer: {
    ar: "في المسار المقترح، يمكن تلقّي العروض خلال مهلة أولية مدتها ٢٤ ساعة، مع إمكانية تمديدها.",
    fr: "Dans le parcours prévu, une demande reçoit des propositions pendant une période initiale de 24 heures, avec possibilité de prolongation.",
    en: "In the proposed workflow, a request can receive proposals for an initial 24 hours, with the option to extend the period.",
  },
  mapTitle: {
    ar: "ولايات تونس",
    fr: "Gouvernorats de Tunisie",
    en: "Tunisia’s governorates",
  },
  footerLocation: {
    ar: 'تونس، تونس',
    fr: 'Tunis, Tunisie',
    en: 'Tunis, Tunisia'
  },
  team: {
    ar: "فريق العمل",
    fr: "Équipe",
    en: "Team",
  },
  teamLabel: {
    ar: "الطاقم",
    fr: "L’équipe",
    en: "The team",
  },
  teamTitle: {
    ar: "فريق",
    fr: "L’équipe",
    en: "The team",
  },
  teamAccent: {
    ar: "حرفتنا",
    fr: "Hirfetna",
    en: "behind Hirfetna",
  },
  teamIntro: {
    ar: "أربع شغوفات يعملن معًا لإبراز المهارة الحرفية التونسية وربط الحرفيين بالفرص الجديدة.",
    fr: "Quatre cofondatrices engagées pour valoriser le savoir-faire tunisien et rapprocher les artisans des opportunités.",
    en: "Four teammates working together to showcase Tunisian craftsmanship and connect artisans with new opportunities.",
  },
  memberRaniaName: {
    ar: "رانيا",
    fr: "Rania",
    en: "Rania",
  },
  memberRaniaRole: {
    ar: "عضوة الفريق",
    fr: "Membre de l’équipe",
    en: "Team member",
  },
  memberRaniaAlt: {
    ar: "صورة رانيا، عضوة فريق حرفتنا",
    fr: "Portrait de Rania, membre de l’équipe Hirfetna",
    en: "Portrait of Rania, Hirfetna team member",
  },
  memberYosraName: {
    ar: "يسرى",
    fr: "Yosra",
    en: "Yosra",
  },
  memberYosraRole: {
    ar: "عضوة الفريق",
    fr: "Membre de l’équipe",
    en: "Team member",
  },
  memberYosraAlt: {
    ar: "صورة يسرى، عضوة فريق حرفتنا",
    fr: "Portrait de Yosra, membre de l’équipe Hirfetna",
    en: "Portrait of Yosra, Hirfetna team member",
  },
  memberOnsName: {
    ar: "أُنس",
    fr: "Ons",
    en: "Ons",
  },
  memberOnsRole: {
    ar: "عضوة الفريق",
    fr: "Membre de l’équipe",
    en: "Team member",
  },
  memberOnsAlt: {
    ar: "صورة أُنس، عضوة فريق حرفتنا",
    fr: "Portrait d’Ons, membre de l’équipe Hirfetna",
    en: "Portrait of Ons, Hirfetna team member",
  },
  memberChaimaName: {
    ar: "شيماء",
    fr: "Chaima",
    en: "Chaima",
  },
  memberChaimaRole: {
    ar: "عضوة الفريق",
    fr: "Membre de l’équipe",
    en: "Team member",
  },
  memberChaimaAlt: {
    ar: "صورة شيماء، عضوة فريق حرفتنا",
    fr: "Portrait de Chaima, membre de l’équipe Hirfetna",
    en: "Portrait of Chaima, Hirfetna team member",
  },
  missionVisionLabel: {
    ar: "رؤيتنا ورسالتنا",
    fr: "Cap & engagement",
    en: "Mission & vision",
  },
  missionTitle: {
    ar: "رسالتنا",
    fr: "Notre mission",
    en: "Our mission",
  },
  missionText: {
    ar: "تسهيل الوصول إلى الفرص المهنية وإبراز مهارة الحرفيين التونسيين.",
    fr: "Faciliter l'accès aux opportunités professionnelles et valoriser le savoir-faire des artisans tunisiens.",
    en: "Facilitate access to professional opportunities and showcase the craftsmanship of Tunisian artisans.",
  },
  visionTitle: {
    ar: "رؤيتنا",
    fr: "Notre vision",
    en: "Our vision",
  },
  visionText: {
    ar: "أن نصبح منصة مرجعية تقرّب الحرف التونسية من العالم الرقمي وتفتح أمامها آفاقًا جديدة.",
    fr: "Devenir une plateforme de référence qui rapproche l'artisanat tunisien du monde numérique et lui ouvre de nouvelles perspectives.",
    en: "Become a reference platform that brings Tunisian craftsmanship closer to the digital world and opens new horizons.",
  },
  platformCtaLabel: {
    ar: "المنصة جاهزة",
    fr: "Passez à l’action",
    en: "Enter the platform",
  },
  platformCtaTitle: {
    ar: "اكتشف منصة",
    fr: "Explorez la plateforme",
    en: "Explore the",
  },
  platformCtaAccent: {
    ar: "حرفتنا الآن",
    fr: "Hirfetna en direct",
    en: "Hirfetna platform",
  },
  platformCtaText: {
    ar: "انشر طلبك، استعرض العروض أو قدّم مهاراتك الحرفية مباشرةً على المنصة.",
    fr: "Publiez une demande, comparez des propositions ou présentez votre savoir-faire directement sur la plateforme.",
    en: "Post a request, compare proposals, or showcase your craft skills directly on the platform.",
  },
  platformCtaPrimary: {
    ar: "الدخول إلى المنصة",
    fr: "Accéder à la plateforme",
    en: "Launch platform",
  },
  platformCtaSecondary: {
    ar: "تواصل معنا",
    fr: "Nous contacter",
    en: "Contact us",
  },
};
