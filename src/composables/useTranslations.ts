import { ref } from 'vue';

const savedLocale = typeof window !== 'undefined' ? localStorage.getItem('locale') || 'fr' : 'fr';
const locale = ref(savedLocale);

const messages: Record<string, any> = {
    fr: {
        nav: {
            download: "Télécharger",
            donate: "Faire un don"
        },
        hero: {
            title: "Méditer, Partager, Jouer, Apprendre et Grandir.",
            subtitle: "Une expérience spirituelle immersive qui combine réseau social, étude biblique approfondie et jeux interactifs."
        },
        features: {
            title: "Fonctionnalités principales",
            social: {
                title: "Réseau Social",
                desc: "Connectez-vous avec une communauté mondiale de croyants. Partagez vos réflexions, vos prières et votre parcours spirituel dans un espace bienveillant."
            },
            bible: {
                title: "Bible interactive",
                desc: "Explorez les Écritures avec des outils modernes d'étude et de personnalisation."
            },
            games: {
                title: "Jeux bibliques",
                desc: "Apprenez en vous amusant avec des quiz interactifs et des défis stimulants."
            }
        },
        creators: {
            title: "Les Créateurs de BibleQuest",
            weact: {
                name: "WeAct4Christ",
                desc: "Une organisation dédiée à la diffusion de l'Évangile à travers les technologies modernes, rendant la Parole de Dieu accessible à tous."
            },
            i20: {
                name: "i20 Technologies",
                desc: "Une entreprise technologique innovante spécialisée dans le développement d'applications qui enrichissent l'expérience spirituelle des utilisateurs."
            },
            collab: "Une collaboration unique entre WeAct4Christ et I20 pour créer une expérience biblique innovante et engageante, combinant expertise spirituelle et excellence technologique."
        },
        testimonials: {
            title: "Ce que disent nos utilisateurs",
            user1: {
                user: "Utilisatrice depuis 8 mois",
                text: "\"BibleQuest a transformé ma façon d'étudier la Bible. Les quiz rendent l'apprentissage vraiment ludique, et j'adore pouvoir partager mes réflexions avec le réseau social intégré.\""
            },
            user2: {
                user: "Utilisateur depuis 1 an",
                text: "\"C'est l'application biblique parfaite pour mes trajets quotidiens. Le système de points et les jeux interactifs m'encouragent à lire les Écritures un peu plus chaque jour.\""
            },
            user3: {
                user: "Utilisatrice depuis 6 mois",
                text: "\"L'interface sombre est très reposante pour les yeux lors de mes lectures du soir. L'expérience utilisateur est exceptionnelle et le design est incroyablement moderne.\""
            }
        },
        team: {
            title: "Notre Équipe",
            boris: {
                role1: "Fondateur WeAct4Christ",
                role2: "CEO & Fondateur",
                desc: "Visionnaire et leader spirituel, Boris a fondé WeAct4Christ avec la mission de rendre la Parole de Dieu accessible à travers la technologie moderne."
            },
            cassi: {
                role1: "Co-fondateur WeAct4Christ",
                desc: "Passionnée par l'impact social et l'éducation spirituelle, Cassi contribue à façonner la vision et la stratégie de WeAct4Christ."
            },
            tegra: {
                role1: "Fondateur I20",
                desc: "Expert en technologie et innovation, Tegra dirige I20 avec la vision de créer des solutions numériques innovante qui transforment l'expérience."
            }
        },
        download: {
            title: "Prêt à transformer votre expérience biblique?",
            subtitle: "Téléchargez BibleQuest dès aujourd'hui et rejoignez notre communauté de plus de 50 000 croyants.",
            appstore: "Télécharger sur",
            playstore: "Obtenir sur",
            support: "Soutenez-nous",
            users: "+50K utilisateurs",
            reviews: "4.8/5 (2,345 avis)"
        },
        footer: {
            desc: "Une nouvelle façon d'explorer, d'apprendre et de partager votre foi.",
            supportText: "Support",
            contact: "Contactez-nous",
            privacy: "Politique de Confidentialité",
            terms: "Conditions d'Utilisation",
            newsletter: {
                title: "Newsletter",
                desc: "Abonnez-vous pour recevoir des mises à jour et des versets inspirants.",
                placeholder: "Votre email",
                btn: "S'abonner",
                agree: "J'accepte de recevoir des emails promotionnels"
            },
            copy: "Copyright: BibleQuest"
        },
        privacy: {
            title: "Politique de Confidentialité",
            s1: { title: "1. Introduction", p1: "Bienvenue sur BibleQuest. Cette politique de confidentialité explique comment nous recueillons, utilisons, partageons et protégeons vos informations personnelles lorsque vous utilisez notre application mobile et nos services." },
            s2: { title: "2. Informations que nous recueillons", l1: "Informations de compte : nom, adresse e-mail, photo de profil.", l2: "Informations d'utilisation : données sur la façon dont vous interagissez avec l'application (jeux, quiz).", l3: "Informations de l'appareil : modèle de l'appareil, système d'exploitation, identifiants uniques." },
            s3: { title: "3. Utilisation des informations", p1: "Nous utilisons vos informations pour :", l1: "Fournir, maintenir et améliorer nos services.", l2: "Personnaliser votre expérience spirituelle.", l3: "Vous envoyer des mises à jour, des alertes de sécurité et des messages d'assistance." },
            s4: { title: "4. Partage des informations", p1: "Nous ne vendons pas vos informations personnelles à des tiers. Nous pouvons partager des informations avec des prestataires de services tiers qui nous aident à exploiter notre application, ou lorsque la loi l'exige." },
            s5: { title: "5. Sécurité", p1: "Nous mettons en œuvre des mesures de sécurité raisonnables pour protéger vos informations contre l'accès non autorisé, l'altération, la divulgation ou la destruction." },
            s6: { title: "6. Droits des utilisateurs", p1: "Vous avez le droit d'accéder, de corriger ou de supprimer vos informations personnelles. Vous pouvez gérer ces paramètres directement dans l'application ou en nous contactant." },
            s7: { title: "7. Mises à jour", p1: "Nous pouvons mettre à jour cette politique de confidentialité de temps à autre. Nous vous informerons de toute modification importante en publiant la nouvelle politique sur cette page." },
            s8: { title: "8. Nous contacter", p1: "Si vous avez des questions concernant cette politique de confidentialité, veuillez nous contacter via notre page de support." }
        },
        terms: {
            title: "Conditions Générales d'Utilisation",
            s1: { title: "1. Acceptation des conditions", p1: "En accédant et en utilisant l'application BibleQuest, vous acceptez d'être lié par ces Conditions Générales d'Utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre application." },
            s2: { title: "2. Description du service", p1: "BibleQuest fournit une plateforme numérique interactive comprenant des outils d'étude biblique, des composants de réseau social et des jeux éducatifs (\"le Service\")." },
            s3: { title: "3. Inscription et compte utilisateur", p1: "Pour utiliser certaines fonctionnalités, vous devez créer un compte. Vous acceptez de fournir des informations exactes et complètes, et de maintenir la confidentialité de vos identifiants de connexion." },
            s4: { title: "4. Code de conduite", p1: "Vous vous engagez à utiliser l'application de manière respectueuse. Est strictement interdit :", l1: "La publication de contenu offensant, haineux ou discriminatoire.", l2: "Le harcèlement d'autres utilisateurs.", l3: "L'utilisation de l'application à des fins commerciales non autorisées.", l4: "Toute tentative de compromettre la sécurité de l'application." },
            s5: { title: "5. Propriété intellectuelle", p1: "Le contenu, le design, le code et les fonctionnalités de l'application sont la propriété exclusive de BibleQuest ou de ses concédants de licence et sont protégés par les lois sur la propriété intellectuelle." },
            s6: { title: "6. Limitation de responsabilité", p1: "BibleQuest est fourni \"tel quel\". Nous ne garantissons pas que le service sera ininterrompu, sécurisé ou exempt d'erreurs. Nous déclinons toute responsabilité pour tout dommage direct ou indirect résultant de l'utilisation de l'application." },
            s7: { title: "7. Résiliation", p1: "Nous nous réservons le droit de suspendre ou de fermer votre compte à tout moment, sans préavis, si nous jugeons que vous avez enfreint ces conditions générales." },
            s8: { title: "8. Modifications des conditions", p1: "Nous pouvons réviser ces conditions à tout moment. L'utilisation continue de l'application après toute modification constitue votre acceptation des nouvelles conditions." }
        }
    },
    en: {
        nav: {
            download: "Download",
            donate: "Donate"
        },
        hero: {
            title: "Meditate, Share, Play, Learn, and Grow.",
            subtitle: "An immersive spiritual experience that combines a social network, in-depth Bible study, and interactive games."
        },
        features: {
            title: "Main Features",
            social: {
                title: "Social Network",
                desc: "Connect with a global community of believers. Share your thoughts, prayers, and spiritual journey in a caring space."
            },
            bible: {
                title: "Interactive Bible",
                desc: "Explore the Scriptures with modern study and customization tools."
            },
            games: {
                title: "Biblical Games",
                desc: "Learn while having fun with interactive quizzes and stimulating challenges."
            }
        },
        creators: {
            title: "The Creators of BibleQuest",
            weact: {
                name: "WeAct4Christ",
                desc: "An organization dedicated to spreading the Gospel through modern technologies, making the Word of God accessible to all."
            },
            i20: {
                name: "i20 Technologies",
                desc: "An innovative technology company specializing in the development of applications that enrich the spiritual experience of users."
            },
            collab: "A unique collaboration between WeAct4Christ and I20 to create an innovative and engaging biblical experience, combining spiritual expertise and technological excellence."
        },
        testimonials: {
            title: "What our users say",
            user1: {
                user: "User for 8 months",
                text: "\"BibleQuest transformed how I study the Bible. The quizzes make learning truly fun, and I love being able to share my thoughts on the built-in social network.\""
            },
            user2: {
                user: "User for 1 year",
                text: "\"It's the perfect biblical app for my daily commute. The points system and interactive games encourage me to read the Scriptures a little more every day.\""
            },
            user3: {
                user: "User for 6 months",
                text: "\"The dark interface is very restful for the eyes during my evening readings. The user experience is outstanding, and the design is incredibly modern.\""
            }
        },
        team: {
            title: "Our Team",
            boris: {
                role1: "Founder of WeAct4Christ",
                role2: "CEO & Founder",
                desc: "A visionary and spiritual leader, Boris founded WeAct4Christ with the mission to make the Word of God accessible through modern technology."
            },
            cassi: {
                role1: "Co-founder of WeAct4Christ",
                desc: "Passionate about social impact and spiritual education, Cassi helps shape the vision and strategy of WeAct4Christ."
            },
            tegra: {
                role1: "Founder of I20",
                desc: "An expert in technology and innovation, Tegra leads I20 with the vision of creating innovative digital solutions that transform the user experience."
            }
        },
        download: {
            title: "Ready to transform your biblical experience?",
            subtitle: "Download BibleQuest today and join our community of over 50,000 believers.",
            appstore: "Download on",
            playstore: "Get it on",
            support: "Support us",
            users: "+50K users",
            reviews: "4.8/5 (2,345 reviews)"
        },
        footer: {
            desc: "A new way to explore, learn, and share your faith.",
            supportText: "Support",
            contact: "Contact us",
            privacy: "Privacy Policy",
            terms: "Terms of Service",
            newsletter: {
                title: "Newsletter",
                desc: "Subscribe to receive updates and inspiring verses.",
                placeholder: "Your email",
                btn: "Subscribe",
                agree: "I agree to receive promotional emails"
            },
            copy: "Copyright: BibleQuest"
        },
        privacy: {
            title: "Privacy Policy",
            s1: { title: "1. Introduction", p1: "Welcome to BibleQuest. This privacy policy explains how we collect, use, share, and protect your personal information when you use our mobile application and services." },
            s2: { title: "2. Information We Collect", l1: "Account information: name, email address, profile picture.", l2: "Usage information: data on how you interact with the app (games, quizzes).", l3: "Device information: device model, operating system, unique identifiers." },
            s3: { title: "3. Use of Information", p1: "We use your information to:", l1: "Provide, maintain, and improve our services.", l2: "Personalize your spiritual experience.", l3: "Send you updates, security alerts, and support messages." },
            s4: { title: "4. Sharing of Information", p1: "We do not sell your personal information to third parties. We may share information with third-party service providers who help us operate our app, or when required by law." },
            s5: { title: "5. Security", p1: "We implement reasonable security measures to protect your information against unauthorized access, alteration, disclosure, or destruction." },
            s6: { title: "6. User Rights", p1: "You have the right to access, correct, or delete your personal information. You can manage these settings directly in the app or by contacting us." },
            s7: { title: "7. Updates", p1: "We may update this privacy policy from time to time. We will notify you of any material changes by posting the new policy on this page." },
            s8: { title: "8. Contact Us", p1: "If you have any questions regarding this privacy policy, please contact us via our support page." }
        },
        terms: {
            title: "Terms of Service",
            s1: { title: "1. Acceptance of Terms", p1: "By accessing and using the BibleQuest application, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our app." },
            s2: { title: "2. Description of Service", p1: "BibleQuest provides an interactive digital platform featuring Bible study tools, social network components, and educational games (\"the Service\")." },
            s3: { title: "3. Registration and User Account", p1: "To use certain features, you must create an account. You agree to provide accurate and complete information, and to maintain the confidentiality of your login credentials." },
            s4: { title: "4. Code of Conduct", p1: "You agree to use the application respectfully. Strictly prohibited:", l1: "Posting offensive, hateful, or discriminatory content.", l2: "Harassing other users.", l3: "Using the application for unauthorized commercial purposes.", l4: "Any attempt to compromise the security of the application." },
            s5: { title: "5. Intellectual Property", p1: "The content, design, code, and features of the application are the exclusive property of BibleQuest or its licensors and are protected by intellectual property laws." },
            s6: { title: "6. Limitation of Liability", p1: "BibleQuest is provided \"as is\". We do not guarantee that the service will be uninterrupted, secure, or error-free. We disclaim all liability for any direct or indirect damage resulting from the use of the app." },
            s7: { title: "7. Termination", p1: "We reserve the right to suspend or close your account at any time, without notice, if we determine that you have violated these general conditions." },
            s8: { title: "8. Changes to Terms", p1: "We may revise these terms at any time. Continued use of the application following any changes constitutes your acceptance of the new terms." }
        }
    },
    es: {
        nav: {
            download: "Descargar",
            donate: "Donar"
        },
        hero: {
            title: "Medita, Comparte, Juega, Aprende y Crece.",
            subtitle: "Una experiencia espiritual inmersiva que combina una red social, estudio bíblico profundo y juegos interactivos."
        },
        features: {
            title: "Características Principales",
            social: {
                title: "Red Social",
                desc: "Conéctate con una comunidad mundial de creyentes. Comparte tus pensamientos, oraciones y viaje espiritual en un espacio solidario."
            },
            bible: {
                title: "Biblia Interactiva",
                desc: "Explora las Escrituras con herramientas modernas de estudio y personalización."
            },
            games: {
                title: "Juegos Bíblicos",
                desc: "Aprende divirtiéndote con cuestionarios interactivos y desafíos estimulantes."
            }
        },
        creators: {
            title: "Los Creadores de BibleQuest",
            weact: {
                name: "WeAct4Christ",
                desc: "Una organización dedicada a difundir el Evangelio a través de tecnologías modernas, haciendo la Palabra de Dios accesible a todos."
            },
            i20: {
                name: "i20 Technologies",
                desc: "Una empresa tecnológica innovadora especializada en el desarrollo de aplicaciones que enriquecen la experiencia espiritual de los usuarios."
            },
            collab: "Una colaboración única entre WeAct4Christ e I20 para crear una experiencia bíblica innovadora y atractiva, combinando experiencia espiritual y excelencia tecnológica."
        },
        testimonials: {
            title: "Lo que dicen nuestros usuarios",
            user1: {
                user: "Usuaria por 8 meses",
                text: "\"BibleQuest transformó mi forma de estudiar la Biblia. Los cuestionarios hacen que aprender sea realmente divertido, y me encanta poder compartir mis pensamientos en la red social integrada.\""
            },
            user2: {
                user: "Usuario por 1 año",
                text: "\"Es la aplicación bíblica perfecta para mis viajes diarios. El sistema de puntos y los juegos interactivos me animan a leer las Escrituras un poco más cada día.\""
            },
            user3: {
                user: "Usuaria por 6 meses",
                text: "\"La interfaz oscura es muy relajante para los ojos durante mis lecturas nocturnas. La experiencia del usuario es excepcional y el diseño es increíblemente moderno.\""
            }
        },
        team: {
            title: "Nuestro Equipo",
            boris: {
                role1: "Fundador de WeAct4Christ",
                role2: "CEO y Fundador",
                desc: "Visionario y líder espiritual, Boris fundó WeAct4Christ con la misión de hacer que la Palabra de Dios sea accesible a través de la tecnología moderna."
            },
            cassi: {
                role1: "Co-fundador de WeAct4Christ",
                desc: "Apasionada por el impacto social y la educación espiritual, Cassi ayuda a dar forma a la visión y estrategia de WeAct4Christ."
            },
            tegra: {
                role1: "Fundador de I20",
                desc: "Experto en tecnología e innovación, Tegra lidera I20 con la visión de crear soluciones digitales innovadoras que transforman la experiencia del usuario."
            }
        },
        download: {
            title: "¿Listo para transformar tu experiencia bíblica?",
            subtitle: "Descarga BibleQuest hoy y únete a nuestra comunidad de más de 50,000 creyentes.",
            appstore: "Descargar en",
            playstore: "Consíguelo en",
            support: "Apóyanos",
            users: "+50K usuarios",
            reviews: "4.8/5 (2,345 opiniones)"
        },
        footer: {
            desc: "Una nueva forma de explorar, aprender y compartir tu fe.",
            supportText: "Soporte",
            contact: "Contáctanos",
            privacy: "Política de Privacidad",
            terms: "Términos de Servicio",
            newsletter: {
                title: "Boletín de noticias",
                desc: "Suscríbete para recibir actualizaciones y versículos inspiradores.",
                placeholder: "Tu correo electrónico",
                btn: "Suscribirse",
                agree: "Acepto recibir correos promocionales"
            },
            copy: "Copyright: BibleQuest"
        },
        privacy: {
            title: "Política de Privacidad",
            s1: { title: "1. Introducción", p1: "Bienvenido a BibleQuest. Esta política de privacidad explica cómo recopilamos, usamos, compartimos y protegemos su información personal cuando usa nuestra aplicación móvil y nuestros servicios." },
            s2: { title: "2. Información que recopilamos", l1: "Información de cuenta: nombre, dirección de correo electrónico, foto de perfil.", l2: "Información de uso: datos sobre cómo interactúa con la aplicación (juegos, cuestionarios).", l3: "Información del dispositivo: modelo del dispositivo, sistema operativo, identificadores únicos." },
            s3: { title: "3. Uso de la información", p1: "Usamos su información para:", l1: "Proporcionar, mantener y mejorar nuestros servicios.", l2: "Personalizar su experiencia espiritual.", l3: "Enviarle actualizaciones, alertas de seguridad y mensajes de soporte." },
            s4: { title: "4. Intercambio de información", p1: "No vendemos su información personal a terceros. Podemos compartir información con proveedores de servicios de terceros que nos ayudan a operar nuestra aplicación, o cuando lo exija la ley." },
            s5: { title: "5. Seguridad", p1: "Implementamos medidas de seguridad razonables para proteger su información contra el acceso no autorizado, alteración, divulgación o destrucción." },
            s6: { title: "6. Derechos del usuario", p1: "Tiene derecho a acceder, corregir o eliminar su información personal. Puede gestionar esta configuración directamente en la aplicación o contactándonos." },
            s7: { title: "7. Actualizaciones", p1: "Podemos actualizar esta política de privacidad de vez en cuando. Le notificaremos cualquier cambio importante publicando la nueva política en esta página." },
            s8: { title: "8. Contáctanos", p1: "Si tiene alguna pregunta sobre esta política de privacidad, contáctenos a través de nuestra página de soporte." }
        },
        terms: {
            title: "Condiciones de Uso",
            s1: { title: "1. Aceptación de los términos", p1: "Al acceder y usar la aplicación BibleQuest, acepta estar sujeto a estos Términos de Servicio. Si no acepta estos términos, no use nuestra aplicación." },
            s2: { title: "2. Descripción del servicio", p1: "BibleQuest proporciona una plataforma digital interactiva con herramientas de estudio bíblico, componentes de redes sociales y juegos educativos (\"el Servicio\")." },
            s3: { title: "3. Registro y cuenta de usuario", p1: "Para usar ciertas funciones, debe crear una cuenta. Acepta proporcionar información precisa y completa, y mantener la confidencialidad de sus credenciales de inicio de sesión." },
            s4: { title: "4. Código de conducta", p1: "Acepta usar la aplicación de manera respetuosa. Queda estrictamente prohibido:", l1: "Publicar contenido ofensivo, de odio o discriminatorio.", l2: "Acosar a otros usuarios.", l3: "Usar la aplicación para fines comerciales no autorizados.", l4: "Cualquier intento de comprometer la seguridad de la aplicación." },
            s5: { title: "5. Propiedad intelectual", p1: "El contenido, el diseño, el código y las características de la aplicación son propiedad exclusiva de BibleQuest o de sus licenciantes y están protegidos por las leyes de propiedad intelectual." },
            s6: { title: "6. Limitación de responsabilidad", p1: "BibleQuest se proporciona \"tal cual\". No garantizamos que el servicio sea ininterrumpido, seguro o libre de errores. Declinamos toda responsabilidad por cualquier daño directo o indirecto resultante del uso de la aplicación." },
            s7: { title: "7. Terminación", p1: "Nos reservamos el derecho de suspender o cerrar su cuenta en cualquier momento, sin previo aviso, si determinamos que ha violado estas condiciones generales." },
            s8: { title: "8. Cambios en los términos", p1: "Podemos revisar estos términos en cualquier momento. El uso continuado de la aplicación después de cualquier cambio constituye su aceptación de los nuevos términos." }
        }
    },
    de: {
        nav: {
            download: "Herunterladen",
            donate: "Spenden"
        },
        hero: {
            title: "Meditieren, Teilen, Spielen, Lernen und Wachsen.",
            subtitle: "Eine immersive spirituelle Erfahrung, die ein soziales Netzwerk, tiefgehendes Bibelstudium und interaktive Spiele kombiniert."
        },
        features: {
            title: "Hauptfunktionen",
            social: {
                title: "Soziales Netzwerk",
                desc: "Vernetzen Sie sich mit einer globalen Gemeinschaft von Gläubigen. Teilen Sie Ihre Gedanken, Gebete und spirituelle Reise in einem fürsorglichen Raum."
            },
            bible: {
                title: "Interaktive Bibel",
                desc: "Erkunden Sie die Schriften mit modernen Studien- und Anpassungswerkzeugen."
            },
            games: {
                title: "Biblische Spiele",
                desc: "Lernen Sie und haben Sie dabei Spaß mit interaktiven Quizzen und anregenden Herausforderungen."
            }
        },
        creators: {
            title: "Die Schöpfer von BibleQuest",
            weact: {
                name: "WeAct4Christ",
                desc: "Eine Organisation, die sich der Verbreitung des Evangeliums durch moderne Technologien widmet und das Wort Gottes für alle zugänglich macht."
            },
            i20: {
                name: "i20 Technologies",
                desc: "Ein innovatives Technologieunternehmen, das sich auf die Entwicklung von Anwendungen spezialisiert hat, die die spirituelle Erfahrung der Nutzer bereichern."
            },
            collab: "Eine einzigartige Zusammenarbeit zwischen WeAct4Christ und I20 zur Schaffung einer innovativen und ansprechenden biblischen Erfahrung, die spirituelle Expertise und technologische Exzellenz kombiniert."
        },
        testimonials: {
            title: "Was unsere Nutzer sagen",
            user1: {
                user: "Nutzerin seit 8 Monaten",
                text: "\"BibleQuest hat meine Art, die Bibel zu studieren, verändert. Die Quizze machen das Lernen wirklich unterhaltsam und ich liebe es, meine Gedanken im integrierten sozialen Netzwerk zu teilen.\""
            },
            user2: {
                user: "Nutzer seit 1 Jahr",
                text: "\"Es ist die perfekte biblische App für meinen täglichen Arbeitsweg. Das Punktesystem und die interaktiven Spiele ermutigen mich, jeden Tag ein wenig mehr in den Schriften zu lesen.\""
            },
            user3: {
                user: "Nutzerin seit 6 Monaten",
                text: "\"Die dunkle Oberfläche ist bei meinen abendlichen Lektüren sehr entspannend für die Augen. Die Benutzererfahrung ist außergewöhnlich und das Design ist unglaublich modern.\""
            }
        },
        team: {
            title: "Unser Team",
            boris: {
                role1: "Gründer von WeAct4Christ",
                role2: "CEO & Gründer",
                desc: "Als Visionär und spiritueller Führer gründete Boris WeAct4Christ mit der Mission, das Wort Gottes durch moderne Technologien zugänglich zu machen."
            },
            cassi: {
                role1: "Mitbegründer von WeAct4Christ",
                desc: "Leidenschaftlich für soziale Wirkung und spirituelle Bildung, trägt Cassi dazu bei, die Vision und Strategie von WeAct4Christ zu gestalten."
            },
            tegra: {
                role1: "Gründer von I20",
                desc: "Als Experte für Technologie und Innovation leitet Tegra I20 mit der Vision, innovative digitale Lösungen zu schaffen, die die Benutzererfahrung transformieren."
            }
        },
        download: {
            title: "Bereit, Ihre biblische Erfahrung zu verändern?",
            subtitle: "Laden Sie BibleQuest noch heute herunter und treten Sie unserer Gemeinschaft von über 50.000 Gläubigen bei.",
            appstore: "Laden im",
            playstore: "Holen bei",
            support: "Unterstütze uns",
            users: "+50K Nutzer",
            reviews: "4.8/5 (2.345 Bewertungen)"
        },
        footer: {
            desc: "Eine neue Art, Ihren Glauben zu erkunden, zu lernen und zu teilen.",
            supportText: "Unterstützung",
            contact: "Kontaktiere uns",
            privacy: "Datenschutzerklärung",
            terms: "Nutzungsbedingungen",
            newsletter: {
                title: "Newsletter",
                desc: "Abonnieren Sie, um Updates und inspirierende Verse zu erhalten.",
                placeholder: "Ihre E-Mail",
                btn: "Abonnieren",
                agree: "Ich stimme zu, Werbe-E-Mails zu erhalten"
            },
            copy: "Copyright: BibleQuest"
        },
        privacy: {
            title: "Datenschutzerklärung",
            s1: { title: "1. Einführung", p1: "Willkommen bei BibleQuest. Diese Datenschutzrichtlinie erklärt, wie wir Ihre persönlichen Daten sammeln, verwenden, weitergeben und schützen, wenn Sie unsere mobile Anwendung und unsere Dienste nutzen." },
            s2: { title: "2. Informationen, die wir sammeln", l1: "Kontoinformationen: Name, E-Mail-Adresse, Profilbild.", l2: "Nutzungsinformationen: Daten darüber, wie Sie mit der Anwendung interagieren (Spiele, Quizze).", l3: "Geräteinformationen: Gerätemodell, Betriebssystem, eindeutige Kennungen." },
            s3: { title: "3. Verwendung von Informationen", p1: "Wir verwenden Ihre Informationen, um:", l1: "Unsere Dienste bereitzustellen, zu warten und zu verbessern.", l2: "Ihre spirituelle Erfahrung zu personalisieren.", l3: "Ihnen Updates, Sicherheitswarnungen und Support-Nachrichten zu senden." },
            s4: { title: "4. Weitergabe von Informationen", p1: "Wir verkaufen Ihre persönlichen Daten nicht an Dritte. Wir können Informationen mit Drittanbietern teilen, die uns helfen, unsere Anwendung zu betreiben, oder wenn dies gesetzlich vorgeschrieben ist." },
            s5: { title: "5. Sicherheit", p1: "Wir setzen angemessene Sicherheitsmaßnahmen ein, um Ihre Informationen vor unbefugtem Zugriff, Änderung, Offenlegung oder Zerstörung zu schützen." },
            s6: { title: "6. Benutzerrechte", p1: "Sie haben das Recht, auf Ihre persönlichen Daten zuzugreifen, diese zu korrigieren oder zu löschen. Sie können diese Einstellungen direkt in der Anwendung verwalten oder uns kontaktieren." },
            s7: { title: "7. Aktualisierungen", p1: "Wir können diese Datenschutzrichtlinie von Zeit zu Zeit aktualisieren. Wir werden Sie über wesentliche Änderungen informieren, indem wir die neue Richtlinie auf dieser Seite veröffentlichen." },
            s8: { title: "8. Kontaktieren Sie uns", p1: "Wenn Sie Fragen zu dieser Datenschutzrichtlinie haben, kontaktieren Sie uns bitte über unsere Support-Seite." }
        },
        terms: {
            title: "Nutzungsbedingungen",
            s1: { title: "1. Annahme der Bedingungen", p1: "Durch den Zugriff auf und die Nutzung der BibleQuest-Anwendung erklären Sie sich mit diesen Nutzungsbedingungen einverstanden. Wenn Sie diesen Bedingungen nicht zustimmen, nutzen Sie unsere Anwendung bitte nicht." },
            s2: { title: "2. Beschreibung des Dienstes", p1: "BibleQuest bietet eine interaktive digitale Plattform mit Bibelstudiumswerkzeugen, sozialen Netzwerkkomponenten und Lernspielen (\"der Dienst\")." },
            s3: { title: "3. Registrierung und Benutzerkonto", p1: "Um bestimmte Funktionen nutzen zu können, müssen Sie ein Konto erstellen. Sie stimmen zu, genaue und vollständige Informationen bereitzustellen und die Vertraulichkeit Ihrer Anmeldedaten zu wahren." },
            s4: { title: "4. Verhaltenskodex", p1: "Sie stimmen zu, die Anwendung respektvoll zu nutzen. Strengstens verboten:", l1: "Veröffentlichung beleidigender, hasserfüllter oder diskriminierender Inhalte.", l2: "Belästigung anderer Benutzer.", l3: "Nutzung der Anwendung für unbefugte kommerzielle Zwecke.", l4: "Jeder Versuch, die Sicherheit der Anwendung zu gefährden." },
            s5: { title: "5. Geistiges Eigentum", p1: "Der Inhalt, das Design, der Code und die Funktionen der Anwendung sind ausschließliches Eigentum von BibleQuest oder seinen Lizenzgebern und durch Gesetze zum Schutz des geistigen Eigentums geschützt." },
            s6: { title: "6. Haftungsbeschränkung", p1: "BibleQuest wird \"wie besehen\" bereitgestellt. Wir garantieren nicht, dass der Dienst ununterbrochen, sicher oder fehlerfrei ist. Wir lehnen jede Haftung für direkte oder indirekte Schäden aus der Nutzung der App ab." },
            s7: { title: "7. Kündigung", p1: "Wir behalten uns das Recht vor, Ihr Konto jederzeit ohne vorherige Ankündigung zu sperren oder zu schließen, wenn wir feststellen, dass Sie gegen diese allgemeinen Bedingungen verstoßen haben." },
            s8: { title: "8. Änderungen der Bedingungen", p1: "Wir können diese Bedingungen jederzeit ändern. Die fortgesetzte Nutzung der Anwendung nach etwaigen Änderungen gilt als Ihre Annahme der neuen Bedingungen." }
        }
    }
};

export function useTranslations() {
    const t = (key: string) => {
        const keys = key.split('.');
        let value = messages[locale.value];
        for (const k of keys) {
            if (value) {
                value = value[k];
            }
        }
        return value || key;
    };

    const setLocale = (lang: string) => {
        locale.value = lang;
        if (typeof window !== 'undefined') {
            localStorage.setItem('locale', lang);
        }
    };

    return {
        locale,
        t,
        setLocale
    };
}
