//Volvemos a traer nuestro esquema o reglas que debe cumplir
import type { SocialLinkItem } from "@/types/social-link-item";


type SocialLinkButtonProps = {
  link: SocialLinkItem;
};
//define que propiedades acepta este componentes
//Me tienes que entregarme una propiedad LInk, pero este link tiene que cumplir con las reglas que definimos


//Crea un diccionario de colores.
//Record <K,V> Es una herramienta de Typescript
//quiero que un objeto donde las llaves K sean de este tipo y los valores (V) de este otro
//variant extra dinamicamente las opciones que tiene nuestra esquema
const variantHoverClasses: Record<SocialLinkItem["variant"], string> = {
  website: "hover:bg-[#0066CC] hover:text-white hover:border-[#0066CC]",
  //
  github: "hover:bg-[#24292e] hover:text-white hover:border-[#24292e]",
  instagram: "hover:bg-[#E4405F] hover:text-white hover:border-[#E4405F]",
  facebook: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
  youtube: "hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]",
};


//Declara la funcion de componente, destructurando la propiedas link para no tener que escribir props.link todo el tiempo
export default function SocialLinkButton({ link }: SocialLinkButtonProps) {
  return (
    //crea un enlace html
    <a
      href={link.href}
      target="_blank"
      //le indica al nevegador que abra el link en una pestaña nueva
      rel="noopener noreferrer"
      //CRUCIAL POR SEGURIDAD
      //Al utilizar "_blank" la nueva pagina podria tomar el control de la pestaña enterior
      //mediante Javascript malicioso
      className={`block w-full translate-x-[-5px] translate-y-[-5px] rounded-[10px] border-3 border-black bg-white/80 px-4 py-3 text-center text-[13px] font-bold uppercase text-black shadow-[1px_1px_0_0_black,2px_2px_0_0_black,3px_3px_0_0_black,4px_4px_0_0_black,5px_5px_0_0_black] backdrop-blur-sm transition-all duration-200 ease-in-out hover:translate-x-0 hover:translate-y-0 hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:border-white/80 dark:bg-black/45 dark:text-white dark:shadow-[1px_1px_0_0_rgba(255,255,255,0.75),2px_2px_0_0_rgba(255,255,255,0.65),3px_3px_0_0_rgba(255,255,255,0.55),4px_4px_0_0_rgba(255,255,255,0.45),5px_5px_0_0_rgba(255,255,255,0.35)] dark:focus-visible:ring-white ${variantHoverClasses[link.variant]}`}
      //block w-full: Hace que el boton ocupe el 100% del ancho disponible
      //translate-x-[-5px] translate-y-[-5px] Efecto 3D, mueve el boton 5 pixeles arriba y a la izquierda de su posicion original
      //shadow-[1px_1px_0_0_black,2px_2px_0_0_black,3px_3px_0_0_black,4px_4px_0_0_black,5px_5px_0_0_black] : dibuja 5 sombras solicas de color negro, empujandolas 1px, 2px... hasta 5px abajo y a la derecha. 
      //COMO MOVIMOS EL BOTON -5PX ANTES, ESTA SOMBRA RELLENRA EL HUECO, CREANDO EL EFECTO 3D
      //backdrop-blur-sm transition-all duration-200 ease-in-out: Difumina un poco lo que hay detras del boton 
      //hover:translate-x-0 hover:translate-y-0 hover:shadow-none: Efecto de click o Aplstar, hover: cuando pasa el raton
      //focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black: Si alguien navega por la web usando TAP esto quita el contorno
      //${variantHoverClasses[link.variant]}`}: INYECTA TODO EL DICCIONARIO DE COLORES QUE DIFINIMOS
    >
    
      {link.label}
    </a>
    //IMPRIME EL TEXTO DE LA RED SOCIAL
  );
}


//"A ver, futuros ingenieros... Vieron que escribí 5 sombras distintas en shadow-[1px_1px... , 5px_5px...]. ¿Qué pasa si borro las de en medio y dejo solo la primera (1px) y la última (5px)?"