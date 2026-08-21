import user1 from "../assets/testimonialsImage/user1.webp";
import user2 from "../assets/testimonialsImage/user2.webp";
import user3 from "../assets/testimonialsImage/user3.webp";
import user4 from "../assets/testimonialsImage/user4.webp";
import user5 from "../assets/testimonialsImage/user5.webp";
import user6 from "../assets/testimonialsImage/user6.webp";

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  image: ImageMetadata;
  rating: number;
}

export const getTestimonialsData = (lang: string): Testimonial[] => {
  const isEn = lang === "en";
  return [
    {
      name: "Alejandra García",
      role: isEn ? "Regular Customer" : "Cliente Habitual",
      text: isEn
        ? "I have finally found a service that has ease, variety and quality, it is already my regular aesthetic treatment."
        : "Por fin he encontrado un servicio que tiene facilidad, variedad y calidad, ya es mi tratamiento estético habitual.",
      image: user1,
      rating: 5,
    },
    {
      name: "Laura Martínez",
      role: isEn ? "First Visit" : "Primera Visita",
      text: isEn
        ? "It was my first time and the experience was wonderful. I felt very comfortable and the final result exceeded my expectations. I will definitely repeat."
        : "Fue mi primera vez y la experiencia fue maravillosa. Me sentí muy cómoda y el resultado final superó mis expectativas. Repetiré sin duda.",
      image: user2,
      rating: 4.5,
    },
    {
      name: "Natasha Cabrera",
      role: isEn ? "Regular Customer" : "Cliente Habitual",
      text: isEn
        ? "Your work and dedication are wonderful. I've been with you for years because I love what you do and how you do it."
        : "Tu trabajo y dedicación son maravillosos. Llevo años contigo porque adoro lo que tú haces y cómo lo haces.",
      image: user3,
      rating: 5,
    },
    {
      name: "María del Carmen Zaraus",
      role: isEn ? "Regular Customer" : "Cliente Habitual",
      text: isEn
        ? "Paula is an artist. She always gets the exact design I want and my nails last for weeks intact. The best!"
        : "Paula es una artista. Siempre consigue el diseño exacto que quiero y mis uñas duran semanas intactas. ¡La mejor!",
      image: user4,
      rating: 5,
    },
    {
      name: "Mari Angeles",
      role: isEn ? "Special Event" : "Evento Especial",
      text: isEn
        ? "I needed perfect nails for a wedding and the result was spectacular."
        : "Necesitaba unas uñas perfectas para una boda y el resultado fue espectacular.",
      image: user5,
      rating: 4.5,
    },
    {
      name: "Valentina Fernández",
      role: isEn ? "Loyal Customer" : "Cliente Fiel",
      text: isEn
        ? "I've been trusting her hands for years and I wouldn't change her for anything. The home service is an invaluable convenience."
        : "Llevo años confiando en sus manos y no la cambio por nada. El servicio a domicilio es una comodidad impagable.",
      image: user6,
      rating: 5,
    },
  ];
};
