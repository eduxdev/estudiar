
import SocialLinkButton from "@/components/ui/SocialLinkButton";
//Tarea el componente visual que diseñamos anteriormente
import { socialLinkItems } from "@/lib/social-link-items";
//traemos nuestro arreglo de datos 


//Hazles notar el símbolo @/. Pregúntales si alguna vez han tenido que escribir rutas horribles como ../../../../components/Boton.js (conocido como "Import Hell" o el infierno de las importaciones). Explícales que el @/ es un Alias de Ruta configurado en Next.js/TypeScript que significa "Ve directo a la raíz del proyecto". Hace el código mucho más limpio y si mueves el archivo de carpeta, la importación no se rompe.

//Declara y exporta nuestra funcion principal que home la pueda utilizar
//Simpre debe de iniciar con mayuscula
export default function SocialLinks() {
  //Abre el espacio donde escribiremos nuestro JSX
  return (
    //crea el contenedor principal 
    <nav className="space-y-3" 
    //space-y-3 Seperacion vertical de 12px entrada cada elemento hijo
    >
      
      {socialLinkItems.map((link) => 
      //Abre las llavez para escribir codigo de javascript dentro de html
      //En html normal se tiene que copiar el pegasr el codigo de boton 5 veces 
      //Si agregregaramos mas redes sociales tendriamos que escribir mas codigo
      //Con .map() hacemo un ciclo. Le decimos por cada elemento de link en mi lista de datos, dibuja un boton
      (
        //Invoca a nuestro componente 
        

        <SocialLinkButton key={link.label} link={link} />
        //link={link}. Le pasa el objetvo de datos competo (label, href, variant) asi el boton sabe de que color pintarse
        //key={link.label}: Necesitamos una manera de rastear cada boton, usamos link.label porque sabemos que no hay dos redes que se llamen igual
      ))}
    </nav>
  );
}


//Vean la pantalla y noten que hay 5 botones renderizados.
//Diles que abran el archivo de datos (social-link-items.ts), copien la línea de GitHub, la peguen abajo y le cambien el nombre a "Mi Portafolio 2".
//Que guarden y miren su pantalla.