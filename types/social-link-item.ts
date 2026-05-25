
//declara y exporta un tipo de datos personalizado
//type nos sirve para decirle que debe de verse un objeto
export type SocialLinkItem = {
  //Todo objeto  que sea un SocialLinkItem debe de tener estas propiedades
  label: string;
  //definimos la primera regla, debe tener una propiedad llamada label y su valor tiene que ser string
  href: string;
  //debe de existir una propiedad href que debe ser de igual forma un string
  variant: "website" | "github" | "instagram" | "facebook" | "youtube";
  //Tipos de union lateral
  //Podriamos haberlos dejado como string, pero esto permitiria a los usuarios escribir con errores, lo que podria romper los estilos
  // | "O"
};



//"En la industria, a esto se le conoce como definir un Esquema (Schema) o un tipado fuerte".