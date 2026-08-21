import type { ImageMetadata } from "astro";
import foto1 from "../assets/galleryImage/1foto.webp";
import foto2 from "../assets/galleryImage/2foto.webp";
import foto3 from "../assets/galleryImage/3foto.webp";
import foto4 from "../assets/galleryImage/4foto.webp";
import foto5 from "../assets/galleryImage/5foto.webp";
import foto6 from "../assets/galleryImage/6foto.webp";
import foto7 from "../assets/galleryImage/7foto.webp";
import foto8 from "../assets/galleryImage/8foto.webp";
import foto9 from "../assets/galleryImage/9foto.webp";

const serviceImages: ImageMetadata[] = [
  foto1,
  foto2,
  foto3,
  foto4,
  foto5,
  foto6,
  foto7,
  foto8,
  foto9,
];

export interface Service {
  title: string;
  description: string;
  fullDescription: string;
  duration: string;
  category?: string;
  featured?: boolean;
  image: ImageMetadata;
  steps: string[];
}

export const getPremiumServices = (lang: string): Service[] => {
  const isEn = lang === "en";
  const services = [
    {
      title: "Essential Care",
      description: isEn
        ? "Spa manicure + spa pedicure without polish."
        : "Manicura spa + pedicura spa sin esmaltado.",
      fullDescription: isEn
        ? "Designed for those seeking a complete wellness experience, the Essential Care service combines the best of spa manicure and spa pedicure in a session of absolute dedication to your hands and feet. Without polish color, the focus is on deep care, hydration, and perfecting your natural nails."
        : "Concebido para quienes desean una experiencia de bienestar completa, el servicio Essential Care combina lo mejor de la manicura spa y la pedicura spa en una sesión de dedicación absoluta a tus manos y pies. Sin color de esmaltado, el foco es el cuidado profundo, la hidratación y el perfeccionamiento de tus uñas naturales.",
      duration: isEn ? "2 hours" : "2 horas",
      featured: true,
      category: "Premium",
      steps: isEn
        ? [
            "Hand disinfection to ensure maximum hygiene conditions",
            "Cuticle removal using combined manicure technique",
            "Filing to give the desired shape to each nail",
            "Application of strengthening shine",
            "Nourishing cuticle oil + finishing moisturizing cream",
          ]
        : [
            "Desinfección de manos para garantizar las máximas condiciones de higiene",
            "Retirada de cutículas mediante la técnica de manicura combinada",
            "Limado para dar la forma deseada a cada uña",
            "Aplicación de brillo endurecedor",
            "Aceite de cutículas nutritivo + crema hidratante de acabado",
          ],
    },
    {
      title: "Velvet Touch",
      description: isEn
        ? "Traditional manicure + spa pedicure without polish."
        : "Manicura tradicional + pedicura spa sin esmaltado.",
      fullDescription: isEn
        ? "The Velvet Touch service fuses the precision of traditional manicure with the depth of a spa pedicure, offering an impeccable result without polish. The skin, soft as velvet; the nails, perfectly shaped."
        : "El servicio Velvet Touch fusiona la precisión de la manicura tradicional con la profundidad de una pedicura spa, ofreciendo un resultado impecable sin esmaltado. La piel, suave como el terciopelo; las uñas, perfectamente perfiladas.",
      duration: isEn ? "2 hours" : "2 horas",
      featured: true,
      category: "Premium",
      steps: isEn
        ? [
            "Hand disinfection to ensure maximum hygiene conditions",
            "Cuticle removal using combined manicure technique",
            "Filing to give the desired shape to each nail",
            "Application of strengthening shine",
            "Nourishing cuticle oil + finishing moisturizing cream",
          ]
        : [
            "Desinfección de manos para garantizar las máximas condiciones de higiene",
            "Retirada de cutículas mediante la técnica de manicura combinada",
            "Limado para dar la forma deseada a cada uña",
            "Aplicación de brillo endurecedor",
            "Aceite de cutículas nutritivo + crema hidratante de acabado",
          ],
    },
    {
      title: "Radiant Glow",
      description: isEn
        ? "Traditional manicure + spa pedicure with traditional polish."
        : "Manicura tradicional + pedicura spa con esmaltado tradicional.",
      fullDescription: isEn
        ? "Radiant Glow brings luminosity to your image by combining a traditional manicure for hands with a spa pedicure for feet, both finished with traditional polish that adds color and shine with an elegant finish."
        : "Radiant Glow aporta luminosidad a tu imagen combinando una manicura tradicional para manos con una pedicura spa para pies, ambas finalizadas con un esmaltado tradicional que aporta color y brillo con un acabado elegante.",
      duration: isEn ? "2 hours 10 min" : "2 horas 10 min",
      featured: true,
      category: "Premium",
      steps: isEn
        ? [
            "Hand disinfection to ensure maximum hygiene conditions",
            "Cuticle removal using combined manicure technique",
            "Filing to give the desired shape to each nail",
            "Application of strengthening base",
            "Two coats of color for a uniform finish",
            "Drying top coat + nourishing cuticle oil",
          ]
        : [
            "Desinfección de manos para garantizar las máximas condiciones de higiene",
            "Retirada de cutículas mediante la técnica de manicura combinada",
            "Limado para dar la forma deseada a cada uña",
            "Aplicación de base endurecedora",
            "Dos capas de color para un acabado uniforme",
            "Brillo secante + aceite de cutículas nutritivo",
          ],
    },
    {
      title: "Pure Grace",
      description: isEn
        ? "Semi-permanent manicure + spa pedicure with traditional polish."
        : "Manicura semipermanente + pedicura spa con esmaltado tradicional.",
      fullDescription: isEn
        ? "Elegance in its maximum expression. Pure Grace combines the durability and impeccable finish of semi-permanent polish on hands with the relaxing experience of a spa pedicure on feet, finished with traditional polish."
        : "La elegancia en su máxima expresión. Pure Grace combina la durabilidad y el acabado impecable del esmaltado semipermanente en manos con la experiencia relajante de una pedicura spa en pies, finalizada con esmaltado tradicional.",
      duration: isEn ? "3 hours" : "3 horas",
      featured: true,
      category: "Premium",
      steps: isEn
        ? [
            "Hand disinfection to ensure maximum hygiene conditions",
            "Cuticle removal using combined manicure technique",
            "Filing and surface polishing",
            "Cleaner application + primer and base",
            "Two coats of color under lamp",
            "Top coat for maximum durability",
          ]
        : [
            "Desinfección de manos para garantizar las máximas condiciones de higiene",
            "Retirada de cutículas mediante la técnica de manicura combinada",
            "Limado y pulido de la superficie",
            "Aplicación de cleaner + primer y base",
            "Dos capas de color bajo lámpara",
            "Top coat para máxima durabilidad",
          ],
    },
    {
      title: "Timeless Beauty",
      description: isEn
        ? "Semi-permanent manicure + spa pedicure with semi-permanent polish."
        : "Manicura semipermanente + pedicura spa con esmaltado semipermanente.",
      fullDescription: isEn
        ? "The most complete of our premium services. Timeless Beauty offers semi-permanent polish on both hands and feet, guaranteeing a long-lasting result with a finish level worthy of the best professional nail art firms."
        : "El más completo de nuestros servicios premium. Timeless Beauty ofrece esmaltado semipermanente tanto en manos como en pies, garantizando un resultado de larga duración con un nivel de acabado digno de las mejores firmas de nail art profesional.",
      duration: isEn ? "3 hours" : "3 horas",
      featured: true,
      category: "Premium",
      steps: isEn
        ? [
            "Hand disinfection to ensure maximum hygiene conditions",
            "Cuticle removal using combined manicure technique",
            "Filing and surface polishing",
            "Cleaner application + primer and base",
            "Two coats of color under lamp",
            "Top coat for maximum durability",
          ]
        : [
            "Desinfección de manos para garantizar las máximas condiciones de higiene",
            "Retirada de cutículas mediante la técnica de manicura combinada",
            "Limado y pulido de la superficie",
            "Aplicación de cleaner + primer y base",
            "Dos capas de color bajo lámpara",
            "Top coat para máxima durabilidad",
          ],
    },
  ];

  return services.map((service, index) => ({
    ...service,
    image: serviceImages[index % serviceImages.length],
  }));
};

export const getManosServices = (lang: string): Service[] => {
  const isEn = lang === "en";
  const services = [
    {
      title: isEn ? "Spa Manicure" : "Manicura spa",
      description: isEn
        ? "Perfecting natural nails, cuticle removal and hydration."
        : "Perfeccionamiento de uñas naturales, retirada de cutículas e hidratación.",
      fullDescription: isEn
        ? "Beyond aesthetic arrangement, the Spa Manicure is a ritual of comprehensive care. We take care of every detail of your hands: hygiene, shape, nutrition, and natural shine, without the need for color."
        : "Más allá del arreglo estético, la Manicura Spa es un ritual de cuidado integral. Nos ocupamos de cada detalle de tus manos: higiene, forma, nutrición y brillo natural, sin necesidad de color.",
      duration: "45 min",
      steps: isEn
        ? [
            "Hand disinfection for maximum hygiene",
            "Cuticle removal using combined manicure technique",
            "Filing to give desired shape",
            "Application of strengthening shine",
            "Nourishing cuticle oil + moisturizing cream",
          ]
        : [
            "Desinfección de manos para máxima higiene",
            "Retirada de cutículas mediante técnica de manicura combinada",
            "Limado para dar la forma deseada",
            "Aplicación de brillo endurecedor",
            "Aceite de cutículas nutritivo + crema hidratante",
          ],
    },
    {
      title: isEn ? "Traditional Polish" : "Esmaltado tradicional",
      description: isEn
        ? "Elegant finish that enhances your nails with color and shine that you can remove yourself at home."
        : "Acabado elegante que realza tus uñas con color y brillo que podrás remover tú misma en casa.",
      fullDescription: isEn
        ? "An elegant finish that enhances your nails with color and shine. Traditional polish offers an impeccable result and the convenience of being able to remove it yourself at home whenever you wish."
        : "Un acabado elegante que realza tus uñas con color y brillo. El esmaltado tradicional ofrece un resultado impecable y la comodidad de poder retirarlo tú misma en casa cuando lo desees.",
      duration: isEn ? "1 hour" : "1 hora",
      featured: true,
      steps: isEn
        ? [
            "Hand disinfection and cuticle removal",
            "Filing for perfect shape",
            "Strengthening base coat application",
            "Two coats of color for uniform finish",
            "Drying top coat + cuticle oil",
          ]
        : [
            "Desinfección de manos y retirada de cutículas",
            "Limado para forma perfecta",
            "Aplicación de base endurecedora",
            "Dos capas de color para acabado uniforme",
            "Brillo secante + aceite de cutículas",
          ],
    },
    {
      title: isEn ? "Semi-permanent Polish" : "Esmaltado semipermanente",
      description: isEn
        ? "Intense color and lasting shine for up to two weeks, with a flawless finish that resists daily rhythm."
        : "Color intenso y brillo duradero hasta por dos semanas, con un acabado impecable que resiste el ritmo diario.",
      fullDescription: isEn
        ? "Intense color, sustained shine, and durability of up to two weeks. Semi-permanent polish is the ideal choice for those seeking a professional finish that withstands the rhythm of daily life without losing presence."
        : "Color intenso, brillo sostenido y una durabilidad de hasta dos semanas. El esmaltado semipermanente es la elección ideal para quienes buscan un acabado profesional que resista el ritmo del día a día sin perder presencia.",
      duration: isEn ? "1 hour 20 min" : "1 hora 20 min",
      featured: true,
      steps: isEn
        ? [
            "Hand disinfection and cuticle removal",
            "Filing and surface polishing",
            "Cleaner application for deep cleaning",
            "Primer and base application",
            "Two coats of color under lamp",
            "Top coat + cuticle oil and moisturizer",
          ]
        : [
            "Desinfección de manos y retirada de cutículas",
            "Limado y pulido de la superficie",
            "Aplicación de cleaner para limpieza profunda",
            "Aplicación de primer y base",
            "Dos capas de color bajo lámpara",
            "Top coat + aceite y crema hidratante",
          ],
    },
    {
      title: isEn ? "Nail Extensions" : "Extensiones de uñas",
      description: isEn
        ? "Lengthen and define your nails with a natural or sophisticated finish, designed to look flawless for longer."
        : "Alargan y definen tus uñas con un acabado natural o sofisticado, diseñado para lucir impecable por más tiempo.",
      fullDescription: isEn
        ? "Designed to lengthen and define your nails with a natural or sophisticated finish, acrylic extensions are the perfect solution for those who desire flawless nails for longer, without depending on natural length."
        : "Diseñadas para alargar y definir tus uñas con un acabado natural o sofisticado, las extensiones de acrílico son la solución perfecta para quienes desean unas uñas impecables por más tiempo, sin depender de la longitud natural.",
      duration: isEn ? "2 hours" : "2 horas",
      steps: isEn
        ? [
            "Hand disinfection and cuticle removal",
            "Previous filing and preparation",
            "Cleaner and primer application",
            "Extension molds placement",
            "Acrylic sculpting of each nail",
            "Filing and two coats of color",
          ]
        : [
            "Desinfección de manos y retirada de cutículas",
            "Limado previo y preparación",
            "Aplicación de cleaner y primer",
            "Colocación de moldes de extensión",
            "Esculpido con acrílico de cada uña",
            "Limado y dos capas de color",
          ],
    },
    {
      title: isEn
        ? "Extension Maintenance (max 21 days)"
        : "Mantenimiento de extensiones (máximo 21 días)",
      description: isEn
        ? "Care and renew your nail extensions to maintain their shape, resistance and perfect finish for longer."
        : "Cuida y renueva tus uñas postizas para mantener su forma, resistencia y acabado perfecto por más tiempo.",
      fullDescription: isEn
        ? "Maintenance is essential to preserve the shape, resistance, and appearance of your extensions. With this service, we renew the growth fill so your nails look perfect at all times."
        : "El mantenimiento es esencial para preservar la forma, la resistencia y el aspecto de tus extensiones. Con este servicio, renovamos el relleno de crecimiento para que tus uñas luzcan perfectas en todo momento.",
      duration: isEn ? "2 hours" : "2 horas",
      steps: isEn
        ? [
            "Hand disinfection and cuticle removal",
            "Filing to unify shape",
            "Cleaner and primer application",
            "Growth area fill with acrylic",
            "Perfecting filing and two coats of color",
          ]
        : [
            "Desinfección de manos y retirada de cutículas",
            "Limado para unificar forma",
            "Aplicación de cleaner y primer",
            "Relleno de zona de crecimiento con acrílico",
            "Limado de perfeccionado y dos capas de color",
          ],
    },
    {
      title: isEn ? "Single Nail Repair" : "Reparación de una uña",
      description: isEn
        ? "Repairs specific breakages or damage, restoring strength, shape and a natural finish to your nails."
        : "Soluciona roturas o daños puntuales, devolviendo fuerza, forma y un acabado natural a tus uñas.",
      fullDescription: isEn
        ? "Breakages or specific damage don't have to be a problem. With this service, we repair the affected nail, returning its shape, strength, and harmony with the rest quickly and effectively."
        : "Las roturas o daños puntuales no tienen por qué ser un problema. Con este servicio, reparamos la uña afectada devolviendo su forma, fortaleza y armonía con el resto de manera rápida y eficaz.",
      duration: "30 min",
      steps: isEn
        ? [
            "Disinfection of affected area",
            "Cuticle removal",
            "Surface preparation and filing",
            "Cleaner and primer application",
            "Mold placement and acrylic sculpting",
            "Filing and color application",
          ]
        : [
            "Desinfección de la zona afectada",
            "Retirada de cutícula",
            "Preparación y limado de superficie",
            "Aplicación de cleaner y primer",
            "Colocación de molde y esculpido con acrílico",
            "Limado y aplicación de color",
          ],
    },
    {
      title: isEn ? "XXL Nail Supplement" : "Suplemento por uñas XXL",
      description: isEn
        ? "Special treatment for extra long nails, guaranteeing strength, perfect shape and a flawless finish."
        : "Tratamiento especial para uñas extra largas, garantizando fuerza, forma perfecta y un acabado impecable.",
      fullDescription: isEn
        ? "For those who opt for extra long nails, this supplement guarantees that each nail receives the time and attention its structure requires, ensuring strength, impeccable shape, and a high-level finish."
        : "Para quienes optan por uñas de longitud extra, este suplemento garantiza que cada uña reciba el tiempo y la atención que su estructura requiere, asegurando fuerza, forma impecable y un acabado de alto nivel.",
      duration: isEn ? "1 hour 30 min" : "1 hora 30 min",
      steps: isEn
        ? [
            "Hand disinfection and cuticle removal",
            "Filing and preparation",
            "Cleaner and primer application",
            "Extension mold placement",
            "Acrylic sculpting and filing",
            "Color application and finishing",
          ]
        : [
            "Desinfección de manos y retirada de cutículas",
            "Limado y preparación",
            "Aplicación de cleaner y primer",
            "Colocación de moldes de extensión",
            "Esculpido con acrílico y limado",
            "Aplicación de color y acabado",
          ],
    },
    {
      title: isEn ? "Semi-permanent Removal" : "Retirada semipermanente",
      description: isEn
        ? "Gently removes color from your nails, while caring for their health."
        : "Elimina suavemente el color de tus uñas, cuidando su salud.",
      fullDescription: isEn
        ? "Removing semi-permanent polish requires technique and patience to preserve the health of the natural nail. At PM Nails, we follow a careful protocol that guarantees complete and damage-free removal."
        : "La retirada del esmaltado semipermanente requiere técnica y paciencia para preservar la salud de la uña natural. En PM Nails, seguimos un protocolo cuidadoso que garantiza una eliminación completa y sin daños.",
      duration: "45 min",
      steps: isEn
        ? [
            "Hand disinfection",
            "Superficial filing to remove protective shine",
            "Specific product application (10-15 min)",
            "Removal with orange stick or cuticle pusher",
            "Nail polishing until completely clean",
            "Cuticle oil and moisturizer application",
          ]
        : [
            "Desinfección de manos",
            "Limado superficial para eliminar brillo protector",
            "Aplicación de producto específico (10-15 min)",
            "Retirada con palito de naranja o empujador",
            "Pulido de uña hasta dejarla completamente limpia",
            "Aplicación de aceite de cutículas y crema hidratante",
          ],
    },
    {
      title: isEn ? "Acrylic Removal" : "Retirada acrílico",
      description: isEn
        ? "Safely removes nail extensions, protecting your natural nails."
        : "Elimina las uñas postizas de manera segura, protegiendo tus uñas naturales.",
      fullDescription: isEn
        ? "Removing acrylic extensions safely is fundamental to preserving the integrity of your natural nails. Our protocol guarantees complete and respectful removal."
        : "Retirar extensiones de acrílico de forma segura es fundamental para preservar la integridad de tus uñas naturales. Nuestro protocolo garantiza una eliminación completa y respetuosa.",
      duration: isEn ? "1 hour" : "1 hora",
      steps: isEn
        ? [
            "Hand disinfection",
            "Superficial filing to remove shine",
            "Specific acrylic removal product (10-15 min)",
            "Removal with file and polishing",
            "Natural nail cleaning",
            "Cuticle oil and moisturizer application",
          ]
        : [
            "Desinfección de manos",
            "Limado superficial para eliminar brillo",
            "Producto específico para retirada de acrílico (10-15 min)",
            "Retirada con lima y pulido",
            "Limpieza de uña natural",
            "Aplicación de aceite de cutículas y crema hidratante",
          ],
    },
    {
      title: isEn ? "Decoration Enhancement" : "Suplemento decoración",
      description: isEn
        ? "Decoration of one or two colors."
        : "Decoración de uno o dos colores.",
      fullDescription: isEn
        ? "Personalize your result with artistic decoration of one or two colors. The finishing touch that makes each manicure unique."
        : "Personaliza tu resultado con una decoración artística de uno o dos colores. El toque final que hace única cada manicura.",
      duration: "20 min",
      steps: isEn
        ? [
            "Design selection (one or two colors)",
            "Application of chosen design",
            "Finishing and sealing",
          ]
        : [
            "Selección de diseño (uno o dos colores)",
            "Aplicación del diseño elegido",
            "Acabado y sellado",
          ],
    },
    {
      title: isEn ? "Premium Decoration Enhancement" : "Suplemento decoración premium",
      description: isEn
        ? "Decorations of more than two colors."
        : "Decoraciones de más de dos colores.",
      fullDescription: isEn
        ? "For those seeking more elaborate designs, this supplement includes decorations with more than two colors. Art on each nail."
        : "Para quienes buscan diseños más elaborados, este suplemento incluye decoraciones con más de dos colores. Arte en cada uña.",
      duration: "45 min",
      steps: isEn
        ? [
            "Complex design selection (3+ colors)",
            "Detailed artistic application",
            "Finishing and sealing",
          ]
        : [
            "Selección de diseño complejo (3+ colores)",
            "Aplicación artística detallada",
            "Acabado y sellado",
          ],
    },
  ];

  return services.map((service, index) => ({
    ...service,
    image: serviceImages[index % serviceImages.length],
  }));
};

export const getPiesServices = (lang: string): Service[] => {
  const isEn = lang === "en";
  const services = [
    {
      title: isEn ? "Spa Pedicure" : "Pedicura spa",
      description: isEn
        ? "Complete foot care that cleanses, exfoliates and hydrates, leaving skin soft and nails perfectly groomed, without color."
        : "Cuidado completo de pies que limpia, exfolia e hidrata, dejando la piel suave y las uñas perfectamente arregladas, sin color.",
      fullDescription: isEn
        ? "A moment of complete care for your feet. The Spa Pedicure cleanses, exfoliates, hydrates, and perfects the nails, without polish, with the sole objective of making your feet look and feel in their best condition."
        : "Un momento de cuidado completo para tus pies. La Pedicura Spa limpia, exfolia, hidrata y perfecciona las uñas, sin esmaltado, con el único objetivo de que tus pies luzcan y se sientan en su mejor estado.",
      duration: isEn ? "1 hour" : "1 hora",
      featured: true,
      steps: isEn
        ? [
            "Feet soak in warm water",
            "Removal of previous color",
            "Cuticle removal using combined technique",
            "Nail cutting and filing",
            "Hard skin removal from soles",
            "Strengthening base + nourishing oil + moisturizer",
          ]
        : [
            "Remojo de pies en agua tibia",
            "Retirada de color anterior",
            "Retirada de cutículas mediante técnica combinada",
            "Corte y limado de uñas",
            "Eliminación de durezas de la planta",
            "Base endurecedora + aceite nutritivo + crema hidratante",
          ],
    },
    {
      title: isEn ? "Traditional Polish" : "Esmaltado tradicional",
      description: isEn
        ? "Lasting color and shine that enhances the beauty of your nails, with an elegant and careful finish that you can remove in the comfort of your home."
        : "Color y brillo duradero que realza la belleza de tus uñas, con un acabado elegante y cuidado que podrás retirar en la comodidad de tu hogar.",
      fullDescription: isEn
        ? "Color and shine that enhances the beauty of your nails with an elegant finish. Traditional polish for feet offers a luminous result that you can remove in the comfort of your home whenever you wish."
        : "Color y brillo que realzan la belleza de tus uñas con un acabado elegante. El esmaltado tradicional para pies ofrece un resultado luminoso que podrás retirar en la comodidad de tu hogar cuando lo desees.",
      duration: "45 min",
      steps: isEn
        ? [
            "Removal of previous color",
            "Cuticle removal using combined technique",
            "Nail cutting and filing",
            "Strengthening base application",
            "Two coats of color for uniform result",
            "Drying top coat + cuticle oil and moisturizer",
          ]
        : [
            "Retirada de color anterior",
            "Retirada de cutículas mediante técnica combinada",
            "Corte y limado de uñas",
            "Aplicación de base endurecedora",
            "Dos capas de color para resultado uniforme",
            "Brillo secante + aceite de cutículas y crema hidratante",
          ],
    },
    {
      title: isEn ? "Semi-permanent Polish" : "Esmaltado semipermanente",
      description: isEn
        ? "Intense and lasting color that keeps your nails flawless and radiant for weeks, with a professional finish."
        : "Color intenso y duradero que mantiene tus uñas impecables y radiantes por semanas, con un acabado profesional.",
      fullDescription: isEn
        ? "Intense color and professional finish that keeps your toenails radiant and impeccable for weeks, without additional effort."
        : "Color intenso y acabado profesional que mantiene tus uñas de los pies radiantes e impecables durante semanas, sin esfuerzo adicional.",
      duration: isEn ? "1 hour" : "1 hora",
      steps: isEn
        ? [
            "Removal of previous color (specific products or drill)",
            "Cuticle removal using combined technique",
            "Nail cutting and filing",
            "Semi-permanent base application",
            "Two coats of color under lamp",
            "Finishing shine + cuticle oil and moisturizer",
          ]
        : [
            "Retirada de color anterior (productos específicos o torno)",
            "Retirada de cutículas mediante técnica combinada",
            "Corte y limado de uñas",
            "Aplicación de base de semipermanente",
            "Dos capas de color bajo lámpara",
            "Brillo finalizador + aceite de cutículas y crema hidratante",
          ],
    },
    {
      title: isEn
        ? "Spa Pedicure with Traditional Polish"
        : "Pedicura spa con esmaltado tradicional",
      description: isEn
        ? "Complete treatment that hydrates, exfoliates and beautifies your feet, finishing with an elegant and lasting color that you can remove in the comfort of your home."
        : "Tratamiento completo que hidrata, exfolia y embellece tus pies, finalizando con un color elegante y duradero que podrás retirar en la comodidad de tu hogar.",
      fullDescription: isEn
        ? "The complete treatment that combines the deep care of Spa Pedicure with the touch of color and elegance of traditional polish. Your feet, perfectly hydrated, exfoliated, and beautified."
        : "El tratamiento completo que combina el cuidado profundo de la Pedicura Spa con el toque de color y elegancia del esmaltado tradicional. Tus pies, perfectamente hidratados, exfoliados y embellecidos.",
      duration: isEn ? "1 hour 20 min" : "1 hora 20 min",
      featured: true,
      steps: isEn
        ? [
            "Feet soak and removal of previous color",
            "Cuticle removal using combined technique",
            "Nail cutting and filing",
            "Hard skin treatment on soles",
            "Exfoliation to renew skin",
            "Strengthening base + two coats of color + top coat",
          ]
        : [
            "Remojo de pies y retirada de color anterior",
            "Retirada de cutículas mediante técnica combinada",
            "Corte y limado de uñas",
            "Tratamiento de durezas de la planta",
            "Exfoliación para renovar la piel",
            "Base endurecedora + dos capas de color + brillo",
          ],
    },
    {
      title: isEn
        ? "Spa Pedicure with Semi-permanent Polish"
        : "Pedicura spa con esmaltado semipermanente",
      description: isEn
        ? "Complete care that hydrates and exfoliates your feet, with an intense color finish that lasts for weeks."
        : "Cuidado completo que hidrata y exfolia tus pies, con un acabado de color intenso y duradero por semanas.",
      fullDescription: isEn
        ? "The most complete experience for foot care: hydration, exfoliation, and an intense color finish that stays in perfect condition for weeks."
        : "La experiencia más completa para el cuidado de tus pies: hidratación, exfoliación y un acabado de color intenso y duradero que se mantiene en perfectas condiciones durante semanas.",
      duration: isEn ? "1 hour 30 min" : "1 hora 30 min",
      featured: true,
      steps: isEn
        ? [
            "Feet soak and removal of previous color",
            "Cuticle removal using combined technique",
            "Nail cutting and filing",
            "Hard skin treatment on soles",
            "Exfoliation to renew skin",
            "Semi-permanent base + two coats of color + top coat",
          ]
        : [
            "Remojo de pies y retirada de color anterior",
            "Retirada de cutículas mediante técnica combinada",
            "Corte y limado de uñas",
            "Tratamiento de durezas de la planta",
            "Exfoliación para renovar la piel",
            "Base de semipermanente + dos capas de color + brillo",
          ],
    },
  ];

  return services.map((service, index) => ({
    ...service,
    image: serviceImages[index % serviceImages.length],
  }));
};
