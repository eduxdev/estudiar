//Importar el componente inteligente de Image de Next js
//Next.js nunca se usa la etiqueta <img> nativa de HTML para imágenes estáticas. Este componente de Next.js optimiza la imagen automáticamente: la comprime, la convierte a formatos modernos como WebP, evita saltos de diseño (CLS) y hace lazy loading (solo la descarga cuando va a aparecer en pantalla).
import Image from "next/image";

//Definimos y exportamos por defecto nuesta funcion
export default function ProfileHeader(){
    //Abre el bloque de rederizado, lo que esta dentro del parentesis es codigo JSX que se 
    //transformara en la interfaz visual
    return(
        //Se crea una seccion 
        //mb-5 agrega un margen el parte inferior para separarlo del siguiente contenido (20px)
        //text center centra todo el texto y los elementos aliables que esten por debajo
        <section className="mb-5 text-center">
            
            <Image  
            src="/image/nagii.jpg" 
            //Indica la ruta de la imagen
            alt="Foto de perfil"
            //Texto alternativo si la imagen no llega a cargar
            width={100}
            height={100}
            //se define el alto y el ancho, next js exige estos valores para apartar el espacio exacto en al pantalla
            className="mx-auto mb-3 aspect-square rounded-full object-cover ring-4 ring-white/80 shadow-lg transition-colors duration-500 dark:ring-white/25" 
            //mx-auto Centra la iamgen horizontalmente (margenees derechos y izquierdos automaticos)
            // mb-3 Margen inferior para separla del nombre
            //rounded-full convierte el cuadro en un circulo pefecto al aplicar margenes redondeados al maximo
            //object-cover Corta y escala la foto para que se llene el circulo  sin distorsionarse ni aplastarse
            //ring-4 ring-white/80: Añadre un anillo exterior  de color blanco con 80% de opacidad
            //shadow-lg: Aplica una sombra proyectada grande debajo de la foto para darle un efecto de profundidad
            //transition-colors sirve para cuando cambiemos de tema claro a oscuro el borde cambie de color de forma suave
            //dark:ring-white/25: EL borde del anillo cambia a color blanco pero solon con el 25% de opacidad
            />
            <h1 className="mb-1 text-2xl font-bold text-black transition-colors duration-500 dark:text-white"
            //h1 creamos un titutlo principal para el nombre del usuario
            //mb-1 Margen inferior de 4px
            //text-2xl: Agranda la tipografia a un tamaño de 24 px
            //text-black dark:text-white por defecto es de color negrom el modo obscuro cambia a color blanco de forma automatica
            //transition-color. hace el cambio de color de con una animacion fluida
            >
                Eduardo Pascual Vilchis
            </h1>    
            <p className="text-sm text-black/80 transition-colors duration-500 dark:text-white/75"
            //Creamos un parrafo
            //text-sm: Reduce el temano de la letra a 14 px
            //text-black/80: Texto negro con un 80% de opacidad
            //dark:text-white/75: En modo obscuro se vuelve blanco con un 75% de opacidad
            >
                Ingeniero en Sistemas Computacionales
            </p>
        </section>
    );
}