// Photos of the homes, shared by the hero slideshow and the "Tour Our Homes" gallery.
import livingImg from './assets/home_living.webp'
import livingImgSmall from './assets/home_living-800.webp'
import bedroom2Img from './assets/home_bedroom2.webp'
import bedroom2ImgSmall from './assets/home_bedroom2-800.webp'
import bath2Img from './assets/home_bath2.webp'
import bath2ImgSmall from './assets/home_bath2-800.webp'
import bedroom3Img from './assets/home_bedroom3.webp'
import bedroom3ImgSmall from './assets/home_bedroom3-800.webp'
import bedroomImg from './assets/home_bedroom.webp'
import bedroomImgSmall from './assets/home_bedroom-800.webp'
import bathImg from './assets/home_bath.webp'
import bathImgSmall from './assets/home_bath-800.webp'
import room1Img from './assets/room1.webp'
import room1ImgSmall from './assets/room1-800.webp'
import room2Img from './assets/room2.webp'
import room2ImgSmall from './assets/room2-800.webp'
import christmasImg from './assets/home_christmas.webp'
import christmasImgSmall from './assets/home_christmas-800.webp'

const homePhotos = [
  {
    src: christmasImg,
    srcSet: `${christmasImgSmall} 800w, ${christmasImg} 1200w`,
    alt: 'Living area with a decorated Christmas tree, wrapped gifts, and a stairlift by the staircase',
  },
  {
    src: livingImg,
    srcSet: `${livingImgSmall} 800w, ${livingImg} 1305w`,
    alt: 'Open living area with a sofa, dining table, and kitchen',
  },
  {
    src: bedroom2Img,
    srcSet: `${bedroom2ImgSmall} 800w, ${bedroom2Img} 1305w`,
    alt: 'Sunlit bedroom with a full bed and white dresser',
  },
  {
    src: bath2Img,
    srcSet: `${bath2ImgSmall} 800w, ${bath2Img} 1305w`,
    alt: 'Accessible bathroom with a roll-in shower, grab bars, and shower bench',
  },
  {
    src: bedroom3Img,
    srcSet: `${bedroom3ImgSmall} 800w, ${bedroom3Img} 1305w`,
    alt: 'Bright bedroom with a window, wooden dresser, and floral artwork',
  },
  {
    src: bedroomImg,
    srcSet: `${bedroomImgSmall} 800w, ${bedroomImg} 1160w`,
    alt: 'Bedroom with a twin bed, nightstand, and armchair',
  },
  {
    src: bathImg,
    srcSet: `${bathImgSmall} 800w, ${bathImg} 1305w`,
    alt: 'Bathroom with a wall-mounted sink and round mirror',
  },
  {
    src: room1Img,
    srcSet: `${room1ImgSmall} 800w, ${room1Img} 972w`,
    alt: 'Spacious living room with light blue walls, a velvet armchair, and wood-look floors',
  },
  {
    src: room2Img,
    srcSet: `${room2ImgSmall} 800w, ${room2Img} 1200w`,
    alt: 'Dining area decorated with balloons and a table set for a resident birthday party',
  },
]

export default homePhotos
