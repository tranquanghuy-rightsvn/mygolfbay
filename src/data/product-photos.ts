// Maker photos, used with the makers' permission as confirmed by the site owner on December 23, 2026. Originals and source links: ../product-photos-reference
import type { ImageMetadata } from 'astro';
import r10 from '../assets/products/r10.webp';
import square from '../assets/products/square.webp';
import mlm2pro from '../assets/products/mlm2pro.webp';
import mevo from '../assets/products/mevo.webp';
import eyeminilite from '../assets/products/eyeminilite.webp';
import stmax from '../assets/products/stmax.webp';
import launchpro from '../assets/products/launchpro.webp';
import r50 from '../assets/products/r50.webp';
import gc3 from '../assets/products/gc3.webp';
import net from '../assets/products/net.webp';
import enc8 from '../assets/products/enc8.webp';
import enc10 from '../assets/products/enc10.webp';
import projector from '../assets/products/projector.webp';
import mat from '../assets/products/mat.webp';
import zh450st from '../assets/products/zh450st.webp';
import th671st from '../assets/products/th671st.webp';
import ak700st from '../assets/products/ak700st.webp';
import softystrip from '../assets/products/softystrip.webp';
import softylite from '../assets/products/softylite.webp';
import softytour from '../assets/products/softytour.webp';
import fiberbuilt from '../assets/products/fiberbuilt.webp';
export const productPhotos: Record<string, { src: ImageMetadata; by: string; alt?: string; dark?: boolean }> = {
  r10: { src: r10, by: 'Garmin' },
  square: { src: square, by: 'Square Golf' },
  mlm2pro: { src: mlm2pro, by: 'Rapsodo' },
  mevo: { src: mevo, by: 'FlightScope', dark: true },
  eyeminilite: { src: eyeminilite, by: 'Uneekor' },
  stmax: { src: stmax, by: 'SkyTrak' },
  launchpro: { src: launchpro, by: 'Bushnell Golf' },
  r50: { src: r50, by: 'Garmin' },
  gc3: { src: gc3, by: 'Foresight Sports' },
  net: { src: net, by: 'Spornia', alt: 'Spornia SPG-7 practice net' },
  enc8: { src: enc8, by: 'Shop Indoor Golf', alt: 'SIG8 enclosure and screen' },
  enc10: { src: enc10, by: 'Shop Indoor Golf', alt: 'SIG10 enclosure and screen' },
  projector: { src: projector, by: 'Optoma', alt: 'Optoma GT2000HDR projector' },
  mat: { src: mat, by: 'GoSports', alt: 'Golfer on a GoSports PRO hitting mat' },
  zh450st: { src: zh450st, by: 'Optoma', alt: 'Optoma ZH450ST projector' },
  th671st: { src: th671st, by: 'BenQ', alt: 'BenQ TH671ST projector', dark: true },
  ak700st: { src: ak700st, by: 'BenQ', alt: 'BenQ AK700ST projector', dark: true },
  softystrip: { src: softystrip, by: 'Shop Indoor Golf', alt: 'SIGPRO Softy hitting strip', dark: true },
  softylite: { src: softylite, by: 'Shop Indoor Golf', alt: 'SIGPRO Softy Tour LITE mat' },
  softytour: { src: softytour, by: 'Shop Indoor Golf', alt: 'SIGPRO Softy Tour mat' },
  fiberbuilt: { src: fiberbuilt, by: 'Fiberbuilt', alt: 'Golfer on a Fiberbuilt Grass Series mat' },
};
