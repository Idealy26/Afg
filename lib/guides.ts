import type { Lang } from '@/lib/site-config'

/**
 * Guides d'expert (contenu éditorial bilingue).
 * Chaque guide répond aux questions que se posent les importateurs : c'est ce
 * contenu que Google et les assistants IA citent comme référence.
 * Ne pas changer un slug déjà publié : l'ancienne adresse renverrait une 404.
 */

export type GuideBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'tip'; title: string; text: string }

export type GuideSection = { id: string; title: string; blocks: GuideBlock[] }

export type GuideContent = {
  slug: string
  title: string
  metaTitle: string
  description: string
  kicker: string
  intro: string
  sections: GuideSection[]
  faq: { q: string; a: string }[]
}

export type Guide = {
  id: string
  image: string
  /** Produits liés (identifiants de dictionaries.ts). */
  productIds: string[]
  published: string
  updated: string
  readingMinutes: number
  content: Record<Lang, GuideContent>
}

const rawGuides: Guide[] = [
  // ------------------------------------------------------------------ VANILLE
  {
    id: 'vanille',
    image: '/images/product-vanilla.png',
    productIds: ['vanille'],
    published: '2026-12-18',
    updated: '2026-12-18',
    readingMinutes: 8,
    content: {
      fr: {
        slug: 'vanille-madagascar-grades-qualite',
        title: 'Vanille de Madagascar : grades, qualité et conseils d’achat',
        metaTitle: 'Vanille de Madagascar : grades, qualité et achat en gros',
        description:
          'Guide complet de la vanille Bourbon de Madagascar : grades (gourmet, TK, extraction), taux d’humidité et de vanilline, préparation, contrôle qualité et conseils pour les importateurs.',
        kicker: 'Guide d’expert · Vanille',
        intro:
          'Madagascar est le premier producteur mondial de vanille et sa vanille Bourbon est la référence du marché. Mais derrière ce nom se cachent des qualités très différentes. Ce guide explique comment la vanille est produite, comment elle est classée et comment l’acheter en toute confiance.',
        sections: [
          {
            id: 'bourbon',
            title: 'Qu’est-ce que la vanille Bourbon de Madagascar ?',
            blocks: [
              {
                type: 'p',
                text: 'La vanille Bourbon est issue de l’espèce Vanilla planifolia, une orchidée grimpante. L’appellation « Bourbon » désigne la vanille de cette espèce cultivée dans les îles de l’océan Indien (Madagascar, les Comores, La Réunion), l’ancien nom de La Réunion étant l’île Bourbon.',
              },
              {
                type: 'p',
                text: 'Madagascar assure la majeure partie de la production mondiale. L’essentiel provient de la région SAVA, au nord-est de l’île, autour des villes de Sambava, Antalaha, Vohémar et Andapa. Le climat chaud et humide et le savoir-faire des producteurs y donnent une vanille aux notes riches, crémeuses et boisées.',
              },
              {
                type: 'p',
                text: 'La fleur de vanillier ne s’ouvre qu’une matinée et n’a pas de pollinisateur naturel à Madagascar : chaque fleur est fécondée à la main. Cette technique, mise au point en 1841 à La Réunion par Edmond Albius, explique en partie la valeur de la vanille.',
              },
            ],
          },
          {
            id: 'preparation',
            title: 'De la gousse verte à la vanille noire : la préparation',
            blocks: [
              {
                type: 'p',
                text: 'Une gousse fraîchement cueillie est verte et sans parfum. Ses arômes, dont la vanilline, se développent pendant une préparation (ou « curing ») qui dure plusieurs mois :',
              },
              {
                type: 'ol',
                items: [
                  'Échaudage : les gousses sont plongées quelques minutes dans une eau chaude (autour de 65 °C) pour stopper leur développement et déclencher les réactions enzymatiques.',
                  'Étuvage : les gousses encore chaudes sont enfermées dans des caisses isolées où elles « transpirent » et prennent leur couleur brune.',
                  'Séchage : alternance d’exposition au soleil et de séchage à l’ombre pendant plusieurs semaines, pour réduire progressivement l’humidité.',
                  'Affinage : la vanille repose en malles pendant des mois pour développer toute sa complexité aromatique.',
                  'Tri et calibrage : les gousses sont classées à la main selon leur longueur, leur aspect et leur humidité, puis mises en bottes.',
                ],
              },
              {
                type: 'tip',
                title: 'Pourquoi la date de récolte compte',
                text: 'Une gousse cueillie trop tôt ne développe jamais tous ses arômes et contient peu de vanilline. Les autorités malgaches fixent chaque année une date d’ouverture de la campagne de récolte pour limiter ce problème. Demandez toujours de quelle campagne provient un lot.',
              },
            ],
          },
          {
            id: 'grades',
            title: 'Les grades de vanille : comment s’y retrouver',
            blocks: [
              {
                type: 'p',
                text: 'Il n’existe pas de grille unique imposée à tous : les grades varient selon les exportateurs et les contrats. Les grandes catégories utilisées sur le marché sont toutefois les suivantes.',
              },
              {
                type: 'table',
                head: ['Grade', 'Aspect', 'Humidité indicative', 'Usage principal'],
                rows: [
                  [
                    'Gourmet / Grade A (vanille noire)',
                    'Gousse noire, brillante, souple et charnue',
                    'Environ 30 à 35 %',
                    'Pâtisserie, chefs, épicerie fine',
                  ],
                  [
                    'TK / Grade B (vanille rouge)',
                    'Gousse brun-rouge, plus sèche, parfois imparfaite',
                    'Environ 20 à 25 %',
                    'Extraction, industrie agroalimentaire',
                  ],
                  [
                    'Cuts / vrac / fendues',
                    'Gousses coupées, fendues ou de petite taille',
                    'Variable',
                    'Extraits, poudre, transformation',
                  ],
                ],
              },
              {
                type: 'p',
                text: 'La longueur est un autre critère de prix : les gousses sont généralement classées par tranches (par exemple de 12 à 14 cm, de 14 à 16 cm, de 16 à 18 cm et plus). Les grandes gousses gourmet sont les plus recherchées par la pâtisserie haut de gamme.',
              },
            ],
          },
          {
            id: 'criteres',
            title: 'Les critères de qualité à vérifier',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Taux de vanilline : il dépend de la maturité de la gousse et de la qualité de la préparation. Il est mesuré en laboratoire et figure dans les cahiers des charges des acheteurs industriels.',
                  'Taux d’humidité : il conditionne la souplesse, le prix au kilo et la conservation. Trop humide, la vanille risque de moisir ; trop sèche, elle perd en arôme.',
                  'Aspect : une gousse gourmet est souple, grasse au toucher, sans taches ni parties dures.',
                  'Odeur : un parfum riche et chaud, sans note de fumée, de moisi ou d’alcool.',
                  'Absence de moisissure : c’est le défaut le plus grave, qui rend un lot impropre.',
                ],
              },
              {
                type: 'tip',
                title: 'Givre ou moisissure ?',
                text: 'Les fines aiguilles blanches et brillantes qui apparaissent parfois sur une gousse sont du « givre » : des cristaux naturels de vanilline, signe d’une vanille riche. La moisissure, elle, forme un duvet terne, blanc ou verdâtre, avec une odeur de moisi.',
              },
              {
                type: 'p',
                text: 'La norme internationale ISO 5565 décrit les spécifications et les méthodes d’analyse de la vanille. Un acheteur professionnel peut s’y référer pour rédiger son cahier des charges.',
              },
            ],
          },
          {
            id: 'formes',
            title: 'Gousses, poudre ou extrait : quelle forme choisir ?',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Gousses entières : pour la pâtisserie, la restauration et l’épicerie fine, où l’aspect compte autant que le goût.',
                  'Poudre de vanille : gousses séchées et broyées, pratique pour les préparations sèches et les mélanges.',
                  'Extrait : obtenu par macération des gousses (souvent de grade extraction), adapté aux usages industriels et aux recettes liquides.',
                ],
              },
            ],
          },
          {
            id: 'acheter',
            title: 'Conseils pour acheter de la vanille en gros',
            blocks: [
              {
                type: 'ol',
                items: [
                  'Définissez votre usage (gourmet ou extraction) avant de parler de prix : c’est lui qui détermine le grade dont vous avez besoin.',
                  'Demandez un échantillon du lot réel, et non un échantillon type, pour vérifier l’aspect, l’odeur et l’humidité.',
                  'Exigez un certificat d’analyse indiquant au minimum l’humidité et le taux de vanilline.',
                  'Vérifiez la traçabilité : région d’origine, campagne de récolte, préparateur.',
                  'Précisez par écrit le conditionnement (sous vide, cartons doublés de papier sulfurisé) et les conditions de transport.',
                  'Méfiez-vous des prix nettement inférieurs au marché : ils cachent souvent une vanille immature ou trop humide.',
                ],
              },
              {
                type: 'tip',
                title: 'Notre approche',
                text: 'Agrofrancegasy sélectionne ses lots directement auprès des producteurs, fournit des échantillons qualifiés sur demande et accompagne chaque expédition d’une documentation export complète.',
              },
            ],
          },
        ],
        faq: [
          {
            q: 'Quelle est la différence entre vanille gourmet et vanille TK ?',
            a: 'La vanille gourmet (grade A, dite « noire ») est souple, brillante et plus humide (environ 30 à 35 %) : elle est destinée à la pâtisserie et à l’épicerie fine. La vanille TK (grade B, dite « rouge ») est plus sèche (environ 20 à 25 %) et sert surtout à l’extraction et à l’industrie.',
          },
          {
            q: 'Pourquoi la vanille de Madagascar est-elle si réputée ?',
            a: 'Grâce à l’espèce Vanilla planifolia, au climat de la région SAVA et à un savoir-faire de préparation transmis depuis des générations, qui donnent une vanille aux arômes riches, crémeux et boisés.',
          },
          {
            q: 'Les cristaux blancs sur une gousse sont-ils un défaut ?',
            a: 'Non, s’il s’agit de fines aiguilles brillantes : c’est du givre de vanilline, signe de qualité. Un duvet terne avec une odeur de moisi est en revanche de la moisissure.',
          },
          {
            q: 'Comment conserver la vanille ?',
            a: 'Dans un emballage hermétique, à l’abri de la lumière, à température ambiante et stable. Le réfrigérateur est déconseillé, car il favorise la condensation.',
          },
        ],
      },
      en: {
        slug: 'madagascar-vanilla-grades-quality',
        title: 'Madagascar Vanilla: Grades, Quality and Buying Guide',
        metaTitle: 'Madagascar Vanilla Grades, Quality & Wholesale Buying Guide',
        description:
          'Complete guide to Madagascar Bourbon vanilla: grades (gourmet, TK, extraction), moisture and vanillin content, curing, quality control and buying tips for importers.',
        kicker: 'Expert guide · Vanilla',
        intro:
          'Madagascar is the world’s leading vanilla producer and its Bourbon vanilla is the market benchmark. Yet the name covers very different qualities. This guide explains how vanilla is produced, how it is graded and how to buy it with confidence.',
        sections: [
          {
            id: 'bourbon',
            title: 'What is Madagascar Bourbon vanilla?',
            blocks: [
              {
                type: 'p',
                text: 'Bourbon vanilla comes from Vanilla planifolia, a climbing orchid. The “Bourbon” name refers to vanilla of this species grown on the Indian Ocean islands (Madagascar, the Comoros, Réunion). Bourbon Island was the former name of Réunion.',
              },
              {
                type: 'p',
                text: 'Madagascar supplies most of the world’s vanilla. The bulk of it comes from the SAVA region in the north-east, around the towns of Sambava, Antalaha, Vohemar and Andapa. Its warm, humid climate and the growers’ know-how produce a vanilla with rich, creamy and woody notes.',
              },
              {
                type: 'p',
                text: 'The vanilla flower opens for a single morning and has no natural pollinator in Madagascar, so every flower is pollinated by hand. This technique, developed in 1841 on Réunion by Edmond Albius, is part of what makes vanilla so valuable.',
              },
            ],
          },
          {
            id: 'curing',
            title: 'From green pod to black vanilla: the curing process',
            blocks: [
              {
                type: 'p',
                text: 'A freshly picked pod is green and has no aroma. Its flavour compounds, including vanillin, develop during a curing process that lasts several months:',
              },
              {
                type: 'ol',
                items: [
                  'Blanching: the pods are dipped for a few minutes in hot water (around 65 °C) to stop their growth and trigger enzymatic reactions.',
                  'Sweating: the still-warm pods are kept in insulated boxes, where they “sweat” and turn brown.',
                  'Drying: alternating sun exposure and shade drying over several weeks gradually reduces moisture.',
                  'Conditioning: the vanilla rests in trunks for months to develop its full aromatic complexity.',
                  'Sorting and grading: pods are sorted by hand by length, appearance and moisture, then tied into bundles.',
                ],
              },
              {
                type: 'tip',
                title: 'Why the harvest date matters',
                text: 'A pod picked too early never develops its full aroma and contains little vanillin. Malagasy authorities set an official opening date for each harvest season to limit this problem. Always ask which season a lot comes from.',
              },
            ],
          },
          {
            id: 'grades',
            title: 'Vanilla grades explained',
            blocks: [
              {
                type: 'p',
                text: 'There is no single grading system imposed on everyone: grades vary between exporters and contracts. The main categories used in the trade are nevertheless as follows.',
              },
              {
                type: 'table',
                head: ['Grade', 'Appearance', 'Indicative moisture', 'Main use'],
                rows: [
                  [
                    'Gourmet / Grade A (black vanilla)',
                    'Black, glossy, supple and plump pod',
                    'About 30 to 35%',
                    'Pastry, chefs, fine food retail',
                  ],
                  [
                    'TK / Grade B (red vanilla)',
                    'Reddish-brown, drier pod, sometimes imperfect',
                    'About 20 to 25%',
                    'Extraction, food industry',
                  ],
                  [
                    'Cuts / bulk / splits',
                    'Cut, split or short pods',
                    'Variable',
                    'Extracts, powder, processing',
                  ],
                ],
              },
              {
                type: 'p',
                text: 'Length also drives price: pods are usually sorted into ranges (for example 12 to 14 cm, 14 to 16 cm, 16 to 18 cm and above). Long gourmet pods are the most sought after by high-end pastry.',
              },
            ],
          },
          {
            id: 'quality',
            title: 'Quality criteria to check',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Vanillin content: it depends on pod maturity and curing quality. It is measured in a laboratory and appears in industrial buyers’ specifications.',
                  'Moisture content: it determines suppleness, price per kilo and shelf life. Too moist and the vanilla may mould; too dry and it loses aroma.',
                  'Appearance: a gourmet pod is supple and oily to the touch, with no spots or hard sections.',
                  'Smell: a rich, warm fragrance with no smoky, musty or alcoholic notes.',
                  'No mould: this is the most serious defect and makes a lot unfit for sale.',
                ],
              },
              {
                type: 'tip',
                title: 'Frost or mould?',
                text: 'The fine, shiny white needles that sometimes appear on a pod are “frost”: natural vanillin crystals and a sign of rich vanilla. Mould, on the other hand, forms a dull white or greenish fuzz with a musty smell.',
              },
              {
                type: 'p',
                text: 'The international standard ISO 5565 describes vanilla specifications and test methods. Professional buyers can refer to it when drafting their specifications.',
              },
            ],
          },
          {
            id: 'forms',
            title: 'Pods, powder or extract: which form to choose?',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Whole pods: for pastry, food service and fine food retail, where appearance matters as much as taste.',
                  'Vanilla powder: dried, ground pods, convenient for dry preparations and blends.',
                  'Extract: made by macerating pods (often extraction grade), suited to industrial uses and liquid recipes.',
                ],
              },
            ],
          },
          {
            id: 'buying',
            title: 'Tips for buying vanilla wholesale',
            blocks: [
              {
                type: 'ol',
                items: [
                  'Define your use (gourmet or extraction) before discussing price: it determines the grade you need.',
                  'Ask for a sample from the actual lot, not a generic sample, to check appearance, smell and moisture.',
                  'Require a certificate of analysis stating at least moisture and vanillin content.',
                  'Check traceability: region of origin, harvest season, curer.',
                  'Specify packaging in writing (vacuum-packed, cartons lined with greaseproof paper) and transport conditions.',
                  'Be wary of prices well below the market: they often hide immature or overly moist vanilla.',
                ],
              },
              {
                type: 'tip',
                title: 'Our approach',
                text: 'Agrofrancegasy sources its lots directly from growers, provides qualified samples on request and ships every order with full export documentation.',
              },
            ],
          },
        ],
        faq: [
          {
            q: 'What is the difference between gourmet and TK vanilla?',
            a: 'Gourmet vanilla (grade A, “black”) is supple, glossy and moister (about 30 to 35%), intended for pastry and fine food. TK vanilla (grade B, “red”) is drier (about 20 to 25%) and is mainly used for extraction and industry.',
          },
          {
            q: 'Why is Madagascar vanilla so highly regarded?',
            a: 'Because of the Vanilla planifolia species, the climate of the SAVA region and curing know-how passed down through generations, which together give a vanilla with rich, creamy and woody aromas.',
          },
          {
            q: 'Are white crystals on a vanilla pod a defect?',
            a: 'Not if they are fine, shiny needles: that is vanillin frost, a sign of quality. A dull fuzz with a musty smell, however, is mould.',
          },
          {
            q: 'How should vanilla be stored?',
            a: 'In airtight packaging, away from light, at a stable room temperature. Refrigeration is not recommended as it encourages condensation.',
          },
        ],
      },
    },
  },

  // ------------------------------------------------------------------ IMPORT
  {
    id: 'importer',
    image: '/images/product-spices.png',
    productIds: ['vanille', 'girofle', 'poivre', 'epices'],
    published: '2026-12-18',
    updated: '2026-12-18',
    readingMinutes: 9,
    content: {
      fr: {
        slug: 'importer-epices-madagascar',
        title: 'Importer des épices de Madagascar : étapes, documents et logistique',
        metaTitle: 'Importer des épices de Madagascar : guide complet pour importateurs',
        description:
          'Comment importer vanille, girofle, poivre et épices de Madagascar : choix du fournisseur, échantillons, Incoterms, paiement, documents d’export, transport et réglementation.',
        kicker: 'Guide d’expert · Import',
        intro:
          'Vanille, girofle, poivre, cannelle, gingembre, curcuma : Madagascar est l’un des grands pays d’origine des épices. Importer depuis l’île demande cependant de bien préparer chaque étape. Ce guide présente le parcours complet, du premier contact à la réception de la marchandise.',
        sections: [
          {
            id: 'pourquoi',
            title: 'Pourquoi s’approvisionner à Madagascar ?',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Des produits de renommée mondiale : vanille Bourbon, girofle, poivre noir et poivre sauvage (voatsiperifery), cacao fin.',
                  'Une grande diversité de terroirs, de la côte Est humide aux hauts plateaux.',
                  'Un accès préférentiel au marché européen : Madagascar applique un accord de partenariat économique (APE) avec l’Union européenne, qui permet d’exporter la plupart des produits sans droits de douane, sous réserve de justifier l’origine.',
                ],
              },
            ],
          },
          {
            id: 'etapes',
            title: 'Les étapes d’une importation réussie',
            blocks: [
              {
                type: 'ol',
                items: [
                  'Définir votre besoin : produit, qualité, forme (entier, moulu, extrait), volume, fréquence et pays de destination.',
                  'Sélectionner le fournisseur : vérifier son existence légale, sa capacité, ses références et sa maîtrise de l’export.',
                  'Valider la qualité sur échantillon, idéalement avec une analyse en laboratoire.',
                  'Négocier le contrat : spécifications, prix, Incoterm, conditionnement, délais et conditions de paiement.',
                  'Suivre la préparation : contrôle qualité avant chargement, éventuellement par un organisme d’inspection indépendant.',
                  'Recevoir les documents et dédouaner la marchandise dans le pays de destination.',
                ],
              },
            ],
          },
          {
            id: 'incoterms',
            title: 'Incoterms et paiement',
            blocks: [
              {
                type: 'p',
                text: 'L’Incoterm fixe qui paie le transport et l’assurance, et à quel moment le risque passe du vendeur à l’acheteur. Les plus utilisés au départ de Madagascar sont :',
              },
              {
                type: 'table',
                head: ['Incoterm', 'Le vendeur prend en charge…', 'Pour qui ?'],
                rows: [
                  [
                    'FOB (Toamasina)',
                    'La marchandise jusqu’à son chargement à bord du navire au port de départ',
                    'Importateurs qui ont leur propre transitaire',
                  ],
                  [
                    'CFR / CIF',
                    'Le fret maritime jusqu’au port d’arrivée (et l’assurance en CIF)',
                    'Importateurs qui préfèrent un prix rendu port',
                  ],
                  [
                    'FCA / CPT (aérien)',
                    'La remise au transporteur aérien, ou le transport jusqu’à l’aéroport de destination',
                    'Petits volumes et produits de forte valeur',
                  ],
                ],
              },
              {
                type: 'p',
                text: 'Pour le paiement, les pratiques courantes sont l’acompte à la commande avec solde contre documents, ou le crédit documentaire (lettre de crédit), qui sécurise les deux parties pour une première collaboration.',
              },
            ],
          },
          {
            id: 'documents',
            title: 'Les documents d’export indispensables',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Facture commerciale.',
                  'Liste de colisage (packing list) : poids, nombre de colis, marquages.',
                  'Document de transport : connaissement (B/L) en maritime, lettre de transport aérien (LTA/AWB) en aérien.',
                  'Certificat d’origine, et preuve d’origine préférentielle (par exemple EUR.1) pour bénéficier de l’exonération de droits vers l’Union européenne.',
                  'Certificat phytosanitaire délivré par les autorités malgaches pour les produits végétaux.',
                  'Certificat d’analyse ou de qualité : humidité, taux de vanilline pour la vanille, résultats microbiologiques ou de contaminants selon le produit.',
                ],
              },
              {
                type: 'tip',
                title: 'Vérifiez avant l’expédition',
                text: 'Demandez une copie des documents avant le départ de la marchandise. Une erreur de nom, de poids ou de code douanier peut bloquer un conteneur plusieurs jours à l’arrivée.',
              },
            ],
          },
          {
            id: 'codes',
            title: 'Codes douaniers (SH) des principaux produits',
            blocks: [
              {
                type: 'p',
                text: 'Le code du Système harmonisé (SH) permet de déterminer les droits et contrôles applicables. Les quatre premiers chiffres sont communs à tous les pays :',
              },
              {
                type: 'table',
                head: ['Produit', 'Position SH'],
                rows: [
                  ['Vanille', '0905'],
                  ['Girofle', '0907'],
                  ['Poivre', '0904'],
                  ['Cannelle', '0906'],
                  ['Gingembre, curcuma et autres épices', '0910'],
                  ['Café', '0901'],
                  ['Fèves de cacao', '1801'],
                  ['Miel naturel', '0409'],
                ],
              },
              {
                type: 'p',
                text: 'Les chiffres suivants varient selon le pays et la forme du produit (entier, broyé…) : faites confirmer le code complet par votre transitaire ou votre commissionnaire en douane.',
              },
            ],
          },
          {
            id: 'logistique',
            title: 'Transport et logistique',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Maritime : la grande majorité du fret part du port de Toamasina (Tamatave), sur la côte Est. C’est la solution la plus économique pour les volumes importants (girofle, poivre, cacao, café).',
                  'Aérien : depuis l’aéroport d’Antananarivo-Ivato, souvent utilisé pour la vanille et les petits volumes de forte valeur.',
                  'Conditionnement : sacs en jute ou polypropylène pour les épices en vrac, emballages sous vide et cartons pour la vanille. Le contrôle de l’humidité pendant le transport est essentiel pour éviter les moisissures.',
                ],
              },
            ],
          },
          {
            id: 'reglementation',
            title: 'Réglementation dans le pays de destination',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Union européenne : les épices doivent respecter les limites maximales de résidus de pesticides et de contaminants (comme les mycotoxines). L’importateur est responsable de la conformité et de la traçabilité des denrées qu’il met sur le marché.',
                  'Cacao et café vers l’UE : ils sont concernés par le règlement européen sur la déforestation (RDUE / EUDR), dont l’entrée en application a été repoussée plusieurs fois. Vérifiez le calendrier en vigueur et les informations de géolocalisation exigées.',
                  'États-Unis : les sites qui produisent ou conditionnent des aliments doivent être enregistrés auprès de la FDA, et chaque envoi alimentaire doit faire l’objet d’une notification préalable (Prior Notice).',
                ],
              },
              {
                type: 'tip',
                title: 'Notre accompagnement',
                text: 'Agrofrancegasy prend en charge le conditionnement, la documentation d’export et la logistique internationale, et fournit des échantillons qualifiés pour valider la qualité avant toute commande.',
              },
            ],
          },
        ],
        faq: [
          {
            q: 'Faut-il payer des droits de douane pour importer des épices de Madagascar en Europe ?',
            a: 'Grâce à l’accord de partenariat économique entre Madagascar et l’Union européenne, la plupart des produits malgaches entrent sans droits de douane, à condition de fournir une preuve d’origine valable. La TVA du pays d’importation reste due.',
          },
          {
            q: 'Quels documents demander à un exportateur malgache ?',
            a: 'Au minimum : facture commerciale, liste de colisage, connaissement ou LTA, certificat d’origine, certificat phytosanitaire et certificat d’analyse du lot.',
          },
          {
            q: 'Transport maritime ou aérien ?',
            a: 'Le maritime, depuis Toamasina, est le plus économique pour les gros volumes. L’aérien, depuis Antananarivo, est plus rapide et adapté aux petits volumes de forte valeur comme la vanille.',
          },
          {
            q: 'Comment limiter les risques lors d’une première commande ?',
            a: 'Validez la qualité sur un échantillon du lot réel, demandez un certificat d’analyse, faites contrôler la marchandise avant chargement et utilisez un mode de paiement sécurisé comme le crédit documentaire.',
          },
        ],
      },
      en: {
        slug: 'import-spices-from-madagascar',
        title: 'Importing Spices from Madagascar: Steps, Documents and Logistics',
        metaTitle: 'How to Import Spices from Madagascar: Complete Importer’s Guide',
        description:
          'How to import vanilla, cloves, pepper and spices from Madagascar: choosing a supplier, samples, Incoterms, payment, export documents, shipping and regulations.',
        kicker: 'Expert guide · Import',
        intro:
          'Vanilla, cloves, pepper, cinnamon, ginger, turmeric: Madagascar is one of the world’s great spice origins. Importing from the island, however, requires careful preparation at every step. This guide walks through the whole process, from first contact to receiving the goods.',
        sections: [
          {
            id: 'why',
            title: 'Why source from Madagascar?',
            blocks: [
              {
                type: 'ul',
                items: [
                  'World-renowned products: Bourbon vanilla, cloves, black pepper and wild pepper (voatsiperifery), fine cocoa.',
                  'A wide variety of terroirs, from the humid east coast to the central highlands.',
                  'Preferential access to the European market: Madagascar applies an Economic Partnership Agreement (EPA) with the European Union, which allows most products to be exported duty-free, provided their origin is proven.',
                ],
              },
            ],
          },
          {
            id: 'steps',
            title: 'The steps of a successful import',
            blocks: [
              {
                type: 'ol',
                items: [
                  'Define your needs: product, quality, form (whole, ground, extract), volume, frequency and destination country.',
                  'Select the supplier: check its legal existence, capacity, references and export experience.',
                  'Validate quality on a sample, ideally with a laboratory analysis.',
                  'Negotiate the contract: specifications, price, Incoterm, packaging, lead times and payment terms.',
                  'Monitor preparation: quality control before loading, possibly by an independent inspection company.',
                  'Receive the documents and clear the goods through customs in the destination country.',
                ],
              },
            ],
          },
          {
            id: 'incoterms',
            title: 'Incoterms and payment',
            blocks: [
              {
                type: 'p',
                text: 'The Incoterm sets who pays for transport and insurance, and when risk passes from seller to buyer. The most common ones for shipments from Madagascar are:',
              },
              {
                type: 'table',
                head: ['Incoterm', 'The seller covers…', 'Best for'],
                rows: [
                  [
                    'FOB (Toamasina)',
                    'The goods until they are loaded on board the vessel at the port of departure',
                    'Importers with their own freight forwarder',
                  ],
                  [
                    'CFR / CIF',
                    'Sea freight to the port of arrival (plus insurance under CIF)',
                    'Importers who prefer a delivered-to-port price',
                  ],
                  [
                    'FCA / CPT (air)',
                    'Handover to the air carrier, or carriage to the destination airport',
                    'Small volumes and high-value products',
                  ],
                ],
              },
              {
                type: 'p',
                text: 'For payment, common practices are a deposit on order with the balance against documents, or a documentary credit (letter of credit), which protects both parties in a first transaction.',
              },
            ],
          },
          {
            id: 'documents',
            title: 'Essential export documents',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Commercial invoice.',
                  'Packing list: weights, number of packages, markings.',
                  'Transport document: bill of lading (B/L) for sea freight, air waybill (AWB) for air freight.',
                  'Certificate of origin, plus proof of preferential origin (for example EUR.1) to benefit from duty-free entry into the European Union.',
                  'Phytosanitary certificate issued by the Malagasy authorities for plant products.',
                  'Certificate of analysis or quality: moisture, vanillin content for vanilla, microbiological or contaminant results depending on the product.',
                ],
              },
              {
                type: 'tip',
                title: 'Check before shipment',
                text: 'Ask for a copy of the documents before the goods leave. A mistake in a name, weight or customs code can hold a container for days on arrival.',
              },
            ],
          },
          {
            id: 'hs-codes',
            title: 'Customs (HS) codes for the main products',
            blocks: [
              {
                type: 'p',
                text: 'The Harmonized System (HS) code determines the duties and controls that apply. The first four digits are the same in every country:',
              },
              {
                type: 'table',
                head: ['Product', 'HS heading'],
                rows: [
                  ['Vanilla', '0905'],
                  ['Cloves', '0907'],
                  ['Pepper', '0904'],
                  ['Cinnamon', '0906'],
                  ['Ginger, turmeric and other spices', '0910'],
                  ['Coffee', '0901'],
                  ['Cocoa beans', '1801'],
                  ['Natural honey', '0409'],
                ],
              },
              {
                type: 'p',
                text: 'The following digits vary by country and by product form (whole, ground…): have the full code confirmed by your freight forwarder or customs broker.',
              },
            ],
          },
          {
            id: 'logistics',
            title: 'Shipping and logistics',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Sea freight: most cargo leaves from the port of Toamasina (Tamatave) on the east coast. It is the most economical option for large volumes (cloves, pepper, cocoa, coffee).',
                  'Air freight: from Antananarivo-Ivato airport, often used for vanilla and small, high-value volumes.',
                  'Packaging: jute or polypropylene bags for bulk spices, vacuum packs and cartons for vanilla. Controlling moisture during transport is essential to prevent mould.',
                ],
              },
            ],
          },
          {
            id: 'regulations',
            title: 'Regulations in the destination country',
            blocks: [
              {
                type: 'ul',
                items: [
                  'European Union: spices must comply with maximum residue levels for pesticides and contaminants (such as mycotoxins). The importer is responsible for the compliance and traceability of the food it places on the market.',
                  'Cocoa and coffee into the EU: they fall under the EU Deforestation Regulation (EUDR), whose application date has been postponed several times. Check the current timeline and the geolocation information required.',
                  'United States: facilities that produce or pack food must be registered with the FDA, and every food shipment requires Prior Notice.',
                ],
              },
              {
                type: 'tip',
                title: 'How we help',
                text: 'Agrofrancegasy handles packaging, export documentation and international logistics, and provides qualified samples so you can validate quality before ordering.',
              },
            ],
          },
        ],
        faq: [
          {
            q: 'Do I pay customs duties when importing spices from Madagascar into Europe?',
            a: 'Under the Economic Partnership Agreement between Madagascar and the European Union, most Malagasy products enter duty-free, provided a valid proof of origin is supplied. Import VAT in the destination country still applies.',
          },
          {
            q: 'Which documents should I ask a Malagasy exporter for?',
            a: 'At a minimum: commercial invoice, packing list, bill of lading or air waybill, certificate of origin, phytosanitary certificate and a certificate of analysis for the lot.',
          },
          {
            q: 'Sea or air freight?',
            a: 'Sea freight from Toamasina is the most economical for large volumes. Air freight from Antananarivo is faster and suits small, high-value volumes such as vanilla.',
          },
          {
            q: 'How can I reduce risk on a first order?',
            a: 'Validate quality on a sample from the actual lot, ask for a certificate of analysis, have the goods inspected before loading and use a secure payment method such as a letter of credit.',
          },
        ],
      },
    },
  },

  // ------------------------------------------------------------------ CACAO
  {
    id: 'cacao',
    image: '/images/product-cocoa.png',
    productIds: ['cacao'],
    published: '2026-12-18',
    updated: '2026-12-18',
    readingMinutes: 6,
    content: {
      fr: {
        slug: 'cacao-fin-madagascar-sambirano',
        title: 'Cacao fin de Madagascar : le guide du cacao du Sambirano',
        metaTitle: 'Cacao fin de Madagascar (Sambirano) : arômes, qualité, achat',
        description:
          'Tout sur le cacao fin de Madagascar : vallée du Sambirano, variétés, profil aromatique, fermentation, critères de qualité des fèves et conseils d’achat pour les chocolatiers.',
        kicker: 'Guide d’expert · Cacao',
        intro:
          'Le cacao de Madagascar est l’un des plus recherchés par les chocolatiers du monde entier. Volumes modestes, mais arômes exceptionnels : voici ce qui fait sa réputation et comment évaluer un lot de fèves.',
        sections: [
          {
            id: 'sambirano',
            title: 'La vallée du Sambirano, berceau du cacao malgache',
            blocks: [
              {
                type: 'p',
                text: 'L’essentiel du cacao de Madagascar est cultivé dans la vallée du Sambirano, au nord-ouest de l’île, autour de la ville d’Ambanja. Le fleuve Sambirano, des sols alluviaux fertiles et un microclimat chaud et humide offrent des conditions idéales aux cacaoyers, souvent cultivés à l’ombre d’autres arbres.',
              },
              {
                type: 'p',
                text: 'Les plantations abritent des cacaoyers de type Trinitario et des arbres d’origine Criollo, introduits à l’époque coloniale. Ce patrimoine génétique est à l’origine du caractère fin du cacao malgache.',
              },
            ],
          },
          {
            id: 'fin',
            title: 'Pourquoi parle-t-on de cacao « fin » ?',
            blocks: [
              {
                type: 'p',
                text: 'Le marché distingue le cacao courant (« bulk »), destiné aux grands volumes, et le cacao fin ou aromatique (« fine flavour »), recherché pour ses arômes. L’Organisation internationale du cacao (ICCO) reconnaît Madagascar comme pays exportateur de cacao fin ou aromatique.',
              },
              {
                type: 'p',
                text: 'Le cacao du Sambirano est connu pour son acidité vive et ses notes de fruits rouges et d’agrumes, avec une faible amertume. Il est très apprécié pour les chocolats d’origine et les tablettes « single origin ».',
              },
            ],
          },
          {
            id: 'post-recolte',
            title: 'Fermentation et séchage : là où se crée l’arôme',
            blocks: [
              {
                type: 'ol',
                items: [
                  'Écabossage : les cabosses mûres sont ouvertes et les fèves, entourées de leur pulpe, sont extraites.',
                  'Fermentation : les fèves fermentent plusieurs jours, généralement en caisses de bois, et sont brassées régulièrement. C’est l’étape décisive pour le développement des précurseurs d’arômes.',
                  'Séchage : les fèves sèchent au soleil, puis sont triées pour atteindre une humidité stable, compatible avec le transport et le stockage.',
                ],
              },
              {
                type: 'tip',
                title: 'Fermentée ou non fermentée ?',
                text: 'Une fève mal fermentée donne un chocolat amer et astringent, sans complexité. Pour la chocolaterie fine, demandez toujours des fèves bien fermentées et vérifiez-le par une épreuve à la coupe.',
              },
            ],
          },
          {
            id: 'qualite',
            title: 'Évaluer un lot de fèves de cacao',
            blocks: [
              {
                type: 'table',
                head: ['Critère', 'Ce qu’il faut vérifier'],
                rows: [
                  ['Humidité', 'Généralement 7,5 % maximum, pour éviter les moisissures pendant le transport'],
                  [
                    'Épreuve à la coupe (cut test)',
                    'Fèves coupées en deux : proportion de fèves bien fermentées (brunes), violettes, ardoisées (non fermentées) ou moisies',
                  ],
                  ['Grainage', 'Nombre de fèves pour 100 g : plus les fèves sont grosses et régulières, mieux c’est'],
                  ['Défauts', 'Fèves moisies, attaquées par les insectes, germées, plates ou agglomérées'],
                  ['Odeur', 'Aucune odeur de fumée, de moisi ou de produit étranger'],
                ],
              },
              {
                type: 'p',
                text: 'Pour un chocolatier, la meilleure validation reste la dégustation : transformer un échantillon en liqueur ou en petite tablette permet d’évaluer le profil aromatique avant de s’engager.',
              },
            ],
          },
          {
            id: 'acheter',
            title: 'Conseils d’achat pour les chocolatiers et industriels',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Demandez un échantillon de la récolte en cours et réalisez votre propre épreuve à la coupe.',
                  'Précisez dans le contrat l’humidité maximale, les taux de défauts tolérés et le grainage.',
                  'Exigez la traçabilité de la zone de production : elle est indispensable pour les chocolats d’origine.',
                  'Pour l’Union européenne, anticipez les exigences du règlement sur la déforestation (RDUE/EUDR), dont la date d’application a été repoussée plusieurs fois : vérifiez le calendrier en vigueur.',
                  'Préférez un conditionnement en sacs de jute propres, stockés au sec et à l’abri des odeurs.',
                ],
              },
              {
                type: 'tip',
                title: 'Notre approche',
                text: 'Agrofrancegasy propose des fèves de cacao du Sambirano fermentées et séchées, sélectionnées auprès des producteurs, avec échantillons sur demande.',
              },
            ],
          },
        ],
        faq: [
          {
            q: 'Où est cultivé le cacao de Madagascar ?',
            a: 'Principalement dans la vallée du Sambirano, au nord-ouest de l’île, autour d’Ambanja.',
          },
          {
            q: 'Quel goût a le cacao de Madagascar ?',
            a: 'Une acidité vive, des notes de fruits rouges et d’agrumes et une faible amertume, ce qui en fait un cacao très recherché pour les chocolats d’origine.',
          },
          {
            q: 'Le cacao de Madagascar est-il un cacao fin ?',
            a: 'Oui. L’Organisation internationale du cacao (ICCO) reconnaît Madagascar comme pays exportateur de cacao fin ou aromatique.',
          },
          {
            q: 'Quelle humidité pour des fèves de cacao à l’export ?',
            a: 'Généralement 7,5 % maximum, afin d’éviter le développement de moisissures pendant le transport et le stockage.',
          },
        ],
      },
      en: {
        slug: 'madagascar-fine-cocoa-sambirano',
        title: 'Madagascar Fine Cocoa: A Guide to Sambirano Cocoa',
        metaTitle: 'Madagascar Fine Cocoa (Sambirano): Flavour, Quality, Buying',
        description:
          'All about Madagascar fine cocoa: the Sambirano valley, varieties, flavour profile, fermentation, cocoa bean quality criteria and buying tips for chocolate makers.',
        kicker: 'Expert guide · Cocoa',
        intro:
          'Madagascar cocoa is among the most sought after by chocolate makers worldwide. Small volumes, exceptional flavour: here is what builds its reputation and how to assess a lot of cocoa beans.',
        sections: [
          {
            id: 'sambirano',
            title: 'The Sambirano valley, home of Malagasy cocoa',
            blocks: [
              {
                type: 'p',
                text: 'Most of Madagascar’s cocoa is grown in the Sambirano valley in the north-west of the island, around the town of Ambanja. The Sambirano river, fertile alluvial soils and a warm, humid microclimate give cocoa trees ideal conditions, often under the shade of other trees.',
              },
              {
                type: 'p',
                text: 'The plantations are home to Trinitario-type cocoa trees and trees of Criollo origin introduced in colonial times. This genetic heritage is behind the fine character of Malagasy cocoa.',
              },
            ],
          },
          {
            id: 'fine',
            title: 'What makes it “fine” cocoa?',
            blocks: [
              {
                type: 'p',
                text: 'The market distinguishes bulk cocoa, traded in large volumes, from fine or flavour cocoa, valued for its aromas. The International Cocoa Organization (ICCO) recognises Madagascar as an exporter of fine or flavour cocoa.',
              },
              {
                type: 'p',
                text: 'Sambirano cocoa is known for its bright acidity and notes of red fruit and citrus, with low bitterness. It is highly valued for origin chocolates and single-origin bars.',
              },
            ],
          },
          {
            id: 'post-harvest',
            title: 'Fermentation and drying: where flavour is made',
            blocks: [
              {
                type: 'ol',
                items: [
                  'Pod opening: ripe pods are opened and the beans, coated in pulp, are removed.',
                  'Fermentation: the beans ferment for several days, usually in wooden boxes, and are turned regularly. This is the decisive step for developing flavour precursors.',
                  'Drying: the beans are sun-dried, then sorted to reach a stable moisture level suitable for shipping and storage.',
                ],
              },
              {
                type: 'tip',
                title: 'Fermented or unfermented?',
                text: 'A poorly fermented bean gives a bitter, astringent chocolate with no complexity. For fine chocolate making, always ask for well-fermented beans and check them with a cut test.',
              },
            ],
          },
          {
            id: 'quality',
            title: 'Assessing a lot of cocoa beans',
            blocks: [
              {
                type: 'table',
                head: ['Criterion', 'What to check'],
                rows: [
                  ['Moisture', 'Usually 7.5% maximum, to prevent mould during shipping'],
                  [
                    'Cut test',
                    'Beans cut in half: share of well-fermented (brown), purple, slaty (unfermented) or mouldy beans',
                  ],
                  ['Bean count', 'Number of beans per 100 g: larger, more even beans are better'],
                  ['Defects', 'Mouldy, insect-damaged, germinated, flat or clustered beans'],
                  ['Smell', 'No smoky, musty or foreign odour'],
                ],
              },
              {
                type: 'p',
                text: 'For a chocolate maker, tasting remains the best validation: turning a sample into liquor or a small bar lets you assess the flavour profile before committing.',
              },
            ],
          },
          {
            id: 'buying',
            title: 'Buying tips for chocolate makers and manufacturers',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Ask for a sample from the current harvest and run your own cut test.',
                  'Specify maximum moisture, tolerated defect rates and bean count in the contract.',
                  'Require traceability of the production area: it is essential for origin chocolates.',
                  'For the European Union, anticipate the requirements of the Deforestation Regulation (EUDR), whose application date has been postponed several times: check the current timeline.',
                  'Prefer clean jute bags, stored dry and away from odours.',
                ],
              },
              {
                type: 'tip',
                title: 'Our approach',
                text: 'Agrofrancegasy offers fermented and dried Sambirano cocoa beans, sourced from growers, with samples available on request.',
              },
            ],
          },
        ],
        faq: [
          {
            q: 'Where is Madagascar cocoa grown?',
            a: 'Mainly in the Sambirano valley in the north-west of the island, around Ambanja.',
          },
          {
            q: 'What does Madagascar cocoa taste like?',
            a: 'Bright acidity, notes of red fruit and citrus and low bitterness, which makes it highly sought after for origin chocolates.',
          },
          {
            q: 'Is Madagascar cocoa a fine cocoa?',
            a: 'Yes. The International Cocoa Organization (ICCO) recognises Madagascar as an exporter of fine or flavour cocoa.',
          },
          {
            q: 'What moisture level should export cocoa beans have?',
            a: 'Usually 7.5% maximum, to prevent mould during shipping and storage.',
          },
        ],
      },
    },
  },
]

/** Typographie française : espace insécable avant « : ; ? ! » et à l'intérieur des guillemets. */
function frenchTypography<T>(value: T): T {
  if (typeof value === 'string') {
    return value
      .replace(/ ([:;?!»])/g, '\u00a0$1')
      .replace(/« /g, '«\u00a0') as T
  }
  if (Array.isArray(value)) return value.map(frenchTypography) as T
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, k === 'slug' || k === 'id' || k === 'type' ? v : frenchTypography(v)]),
    ) as T
  }
  return value
}

export const guides: Guide[] = rawGuides.map((g) => ({
  ...g,
  content: { ...g.content, fr: frenchTypography(g.content.fr) },
}))

// ---- Chemins d'URL ----

export function guidesPath(lang: Lang): string {
  return lang === 'en' ? '/en/guides' : '/guides'
}

export function guidePath(id: string, lang: Lang): string {
  const guide = guides.find((g) => g.id === id)
  const slug = guide?.content[lang].slug ?? id
  return `${guidesPath(lang)}/${slug}`
}

export function findGuide(lang: Lang, slug: string): Guide | undefined {
  return guides.find((g) => g.content[lang].slug === slug)
}

export function guidesForProduct(productId: string): Guide[] {
  return guides.filter((g) => g.productIds.includes(productId))
}
