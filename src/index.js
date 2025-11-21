// Bilder importieren und Variablen zuweisen
import image1 from "./assets/baume-8685835.jpg";
import image2 from "./assets/baume-8699965.jpg";
import image3 from "./assets/baume-8790680.jpg";
import image4 from "./assets/fruhling-8718926.jpg";
import image5 from "./assets/fruhling-8718936.jpg";
import image6 from "./assets/fruhling-8718937.jpg";
import image7 from "./assets/fruhling-8744740.jpg";

// CSS importieren
import "./image_carousel/styles.css";

// Carousel-Funktion importieren
import { imageCarousel } from "./image_carousel/index.js";

const imageCarousee = imageCarousel(
  "image_carousel_one", //ID vom Elternelement
  [
    //Link zu den Bildern
    { image: image1, alt: "Bild" },
    { image: image2, alt: "Bild" },
    { image: image3, alt: "Bild" },
    { image: image4, alt: "Bild" },
    { image: image5, alt: "Bild" },
    { image: image6, alt: "Bild" },
    { image: image7, alt: "Bild" },
  ],
  { width: 300, height: 400 }, //Anzeigemaße der Bilder

  {
    autoScroll: false,
    scrollDots: true,
    scrollArrows: true,
    scrollArrowColor: "#7c7c7cff",
  }
);
