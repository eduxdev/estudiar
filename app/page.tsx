//Importaciones
import ProfileHeader from "@/components/sections/ProfileHeader";
import SocialLinks from "@/components/sections/SocialLinks";
import { ThemeTogglerButton } from "@/components/ui/ThemeTogglerButton";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[url('/image/kai.webp')] bg-cover bg-top text-black transition-colors duration-500 dark:text-white"
    //relative: crea un contexto de posicionamiento. Es el "ancla" para que lo elementos hijo se acomoden respecto a la pantalla
    //min-h-screen Fuerza a que el contenedor mida, como minino el 100% del alto de la pantalla del usuario impodiente que el fondo se corte 
    //overflow-x-hidden: Es un seguro de vida en css si algun elemento por error se desfasa hacia los datos, oculta el excedente para que no aparezca scroll horizontal en telefonos
    //bg-[url('/img/kai.webp')] Usa una clase para cargar una imagen
    //bg-cover bg-top: bg-cover: hace que la imagen de fondo se estire y cubra toda la pantalla sin deformarse 
    //bg-top se asegura que la imgen  se alinie desde la parte superior
    //text-black dark:text-white: El color de la letras base de tod ala pagina sera negro en modo claro y pasaran a blanco en modo obscuro
    >
      <div className="absolute inset-0 bg-white/55 backdrop-blur-[20px] transition-colors duration-500 dark:bg-slate-950/75" 
      //absolute inset-0: Hace que este div este en el punto (0,0) y lo estira para que mida exactamente lo mismo que el padre
      //bg-white/55: En modo claro, punta la capa blanca con un 55% de opacidad, aclarando la imagen de fondo
      //backdrop-blur-[20px]: Desenfoca todo lo qeu estre dentras de este div
      //dark:bg-slate-950/75: En modo obscuro en lugar de blanco, pinta el fondo de color pizzara muy ocscuro con un 75% de opacidad
      />

      <div className="fixed right-4 top-4 z-20 "
      //Contenedor para el botton
      //fixed right-4 top-4: Saca el elemento del flujo normal de la pagiana y lo pega permanentemente a 16px de la parte superior y 16px de la parte derecha, sin importar si es usuario hace scroll hacia abajo
      //z-20 Le da una coodenada en el eje z alta para garantizar que el boton flote por encima de la tarjetas u otros textos sinq queda oculto por dentras
      >
        <ThemeTogglerButton
          className="rounded-full border-2 border-black bg-white/80 shadow-[3px_3px_0_0_black] backdrop-blur-md hover:bg-white dark:border-white/70 dark:bg-black/60  dark:shadow-[3px_3px_0_0_rgba(255,255,255,0.45)] dark:hover:bg-zinc-900"
          //Modo claro: rounded-full (circulo), border-2 border-black (borde negro marcado) 
          //bg-white/80 con backdrop-blur-md (estilo del boton)
          //sshadow-[3px_3px_0_0_black] crea una sombra

          //Modo osbcuro: el borde se suaviza a blanco 
          //border-white/70 
          //bg-black/60 el fondo de obscurece 

          modes={["light", "dark"]}
          size="default"
          variant="outline"
          //Le pasa las propiedades de configuración al botón. En este caso, restringe los modos de rotación a solo light y dark (ignorando el modo system), y cierra el contenedor fijo.
        />
      </div>

      <main className="relative z-10 mx-auto mt-16 flex min-h-[calc(100vh-64px)] w-[90%] max-w-[500px] flex-col rounded-[28px] border border-black/10 bg-white/35 px-4 py-6 text-center shadow-2xl backdrop-blur-md transition-colors duration-500 dark:border-white/10 dark:bg-black/35 dark:shadow-black/40"
      //Estilizacion de la tarjeta}
      //relative z-10: Asegura que la tarjeta se renderice por encima de la capa de desenfoque de z-0
      //mx-auto: Cntra la tarjeta horizontalmente en la pantalla
      //mt-16 Le da un margen superior de 64px para que no quede pegado a la parte de arriba
      //flex flex-col: Convierte la terjeta en un contenedor flexbox vertical, ordenadndo hijos (ProfileHeader y SocialLinks)
      //min-h-[calc(100vh-64px)]: Esto hace que se estire proporcilnalmente a caulquier dispositivo
      //w-[90%] max-w-[500px]: En celurales ocupara el 90% del ancho disponible, pero en computadora solo ocupara 500px
      //rounder-[28px]: Border muy redondeados y modernos de la tarjeta
      //border border-black/10 bg-white/35 shadow-2xl backdrop-blur-md Un borde muy tenue, fondo blanco muy transpatente y desenfoque
      //dark: bg-black/35 el fondo de la tarjeta cambia a negro transparente 
      >
        <ProfileHeader />
        <SocialLinks />
      </main>
    </div>
  );
}