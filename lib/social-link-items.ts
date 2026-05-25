//Importacion de nuestra schema 
//solo estoy trayendo reglas de diseño no codigo ejecutable 
import type { SocialLinkItem } from "@/types/social-link-item";

export const socialLinkItems: SocialLinkItem[] = [
  //Crea y exporta una constante que contiene nuestra lista de redes sociales. 
  //Plural, indica que guardaba varios elementos.
  //Los corchetes significas Array o Lista
  //Esta variable no es una lista de numeros o texto al azar, es una lista donde cada elemento tiene que cumplir con la reglas que definimos anteriormente
  
  { label: "Sitio Web", href: "#", variant: "website" },
  //El primero objeto de nuestra lista, el cual cumple con las reglas
  { label: "GitHub", href: "https://github.com/ricardodioniciocbd", variant: "github" },
  { label: "Instagram", href: "#", variant: "instagram" },
  { label: "Facebook", href: "#", variant: "facebook" },
  { label: "YouTube", href: "#", variant: "youtube" },
  { label: "Mi portafolio", href: "#", variant: "youtube" },
];


