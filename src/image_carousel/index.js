export function imageCarousel(
  parentContainerID,
  images,
  imageDimensions,
  settings
) {
  //Bildcontainer und Bilder werden Generiert und angehängt
  const carouselContainer = document.createElement("div");
  carouselContainer.classList.add("ImageCarousel");
  for (let i = 0; i < images.length; i++) {
    const imageElements = document.createElement("img");
    imageElements.src = images[i].image;
    imageElements.alt = images[i].alt;
    imageElements.style.width = imageDimensions.width + "px";
    imageElements.style.height = imageDimensions.height + "px";
    carouselContainer.append(imageElements);
  }
  const parentContainer = document.getElementById(parentContainerID);
  const scrollControllerContainer = document.createElement("div");
  scrollControllerContainer.classList.add("ScrollControllerContainer");
  parentContainer.prepend(scrollControllerContainer);
  parentContainer.prepend(carouselContainer);

  //Funktion zum scrollen
  const firstImage = carouselContainer.querySelector("img");
  const imagesWidth = firstImage.offsetWidth;
  const firstImageStyle = getComputedStyle(firstImage);
  const marginLeft = parseInt(firstImageStyle.marginLeft);
  const marginRight = parseInt(firstImageStyle.marginRight);
  const scollWidth = imagesWidth + marginLeft + marginRight;
  const maxScrollRight = 0;
  const maxScrollLeft =
    carouselContainer.scrollWidth - carouselContainer.clientWidth;

  function scrollVertical(scroll) {
    const scrollPositionX = carouselContainer.scrollLeft;
    if (scroll.left && scrollPositionX === maxScrollLeft) {
      //Bei maxScrollLeft wird zum Anfang gescroolt
      carouselContainer.scrollTo({
        left: 0,
        behavior: "smooth",
      });
    } else if (scroll.right && scrollPositionX === maxScrollRight) {
      //Bei maxScrollRight wird zum Ende gescroolt
      carouselContainer.scrollTo({
        left: maxScrollLeft,
        behavior: "smooth",
      });
    } else {
      if (scroll.left) {
        //Bei scrollLeft true wird nach Links Gescrollt
        carouselContainer.scrollBy({
          left: scollWidth,
          behavior: "smooth",
        });
      } else if (scroll.right) {
        //Bei scrollRight false wird nach Rechts Gescrollt
        carouselContainer.scrollBy({
          left: -scollWidth,
          behavior: "smooth",
        });
      }
    }
  }

  //Autoscrollfunktion fals eingestellt
  if (settings.autoScroll) {
    setInterval(() => scrollVertical({ left: true }), 5000);
  }

  //Scrollpfeile fals eingestellt
  if (settings.scrollArrows) {
    const arrowRightSVG = `<svg class="ArrowRight" id="arrow_Right" version="1.1" id="Icons" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" 
            viewBox="0 0 32 32" xml:space="preserve">
        <style type="text/css">
            .st0{fill:none;stroke:${settings.scrollArrowColor};stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:10;}
        </style>
        <circle class="st0" cx="16" cy="16" r="13"/>
        <polyline class="st0" points="14,11 19,16 14,21 "/>
        </svg>`;
    const arrowLeftSVG = `<svg class="ArrowLeft" id="arrow_Left" version="1.1" id="Icons" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" 
            viewBox="0 0 32 32" xml:space="preserve">
        <style type="text/css">
            .st0{fill:none;stroke:${settings.scrollArrowColor};stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:10;}
        </style>
        <circle class="st0" cx="16" cy="16" r="13"/>
        <polyline class="st0" points="18,21 13,16 18,11 "/>
        </svg>`;
    scrollControllerContainer.insertAdjacentHTML("afterbegin", arrowRightSVG);
    scrollControllerContainer.insertAdjacentHTML("afterbegin", arrowLeftSVG);

    const arrowRight = document.getElementById("arrow_Right");
    arrowRight.addEventListener("click", () => {
      scrollVertical({ left: true });
    });
    const arrowLeft = document.getElementById("arrow_Left");
    arrowLeft.addEventListener("click", () => {
      scrollVertical({ right: true });
    });
  }
}
