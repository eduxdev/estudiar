'use client'

import * as React from 'react';
import {useTheme} from 'next-themes'
import {Monitor, Moon, Sun} from 'lucide-react'
import { VariantProps } from 'class-variance-authority';

import {
    ThemeToggler as ThemeTogglerPrimitive,
    type ThemeTogglerProps as ThemeTogglerPrimitiveProps,
    type ThemeSelection,
    type Resolved,

} from '@/components/motion/theme-toggle-logic';

import {buttonVariants} from '@/components/motion/icon-button';
import {cn} from '@/lib/utils'


const getIcon =(
    effective: ThemeSelection,
    resolved: Resolved,
    modes: ThemeSelection[],
) =>{
    const theme = modes.includes('system') ? effective: resolved 
    return theme === 'system' ?(
        <Monitor />
    ) : theme === 'dark' ? (
        <Moon />
    ) : (
        <Sun />
    )
}

//Esta funcion que calcula matematicamente cual el siguiente tema al que debemos cambiar cuando el usuario haga click
const getNextTheme = (
    effective : ThemeSelection,
    modes: ThemeSelection[],
): ThemeSelection => {
    //busca en que posicion (indice 0,1,2) de la lista de modos se encuentra el tema actual
    const i = modes.indexOf(effective);
    //Si por algun error extraño el tema actual no existe en a lista de modos, devuelve por defecto el primer modo de la lista
    if (i === -1) return modes[0]
    //Suma 1 al indice actual y le aplica el operados residuo con respecto al todo de modo, es que haces que si estas
    //en el ultimo elemento, el resultado vuelva a ser 0 de forma circular infinita
    return modes[(i + 1) % modes.length] 
}

//define todas las propiedades de nuestro componente, primero herada todoas la funciones nativad de un 
//boton html  como disable, id, arialabel
type ThemeTogglerButtonProps = React.ComponentProps<'button'> &
//Ahora sumaremos todas las variables de estilo que nosotros hemos creados
VariantProps<typeof buttonVariants> & {
    //Agregamos tres propieades personalizadas y opciones ? a la lista de modos a rotar, un disparador de cambio inmediato
    //y la direccion de la animacion
    modes?: ThemeSelection[]
    onImmediateChange?: ThemeTogglerPrimitiveProps['onImmediateChange']
    direction?: ThemeTogglerPrimitiveProps['direction']
}

//Inializacion de componente y Hooks

//declara la funcion de componente desestruturando las props que recibe. 
//A las propiedades clave les asigna un valor por defecto.
function ThemeTogglerButton({
    variant = 'default',
    size = 'default',
    modes = ['light', 'dark', 'system'],
    direction = 'ltr',
    onImmediateChange,
    onClick,
    className,
    ...props
}: ThemeTogglerButtonProps){
    //Extrae el hook de temas las variables esenciales
    //El tema configurado, el tema real aplicado, y la funcion de cambiar el tema
    const {theme, resolvedTheme, setTheme} = useTheme()
    //Crea un estado local tipo booleanio inicializado en flase.
    //Nos servira para saber si el componente ya se renderizo fisicamente en la pantalla de usuario
    const [mounted, setMounted] = React.useState(false)

//Ejecuta un efecto secundario en el ciclo de via del componente.
//Le decimos a react que ejecute una unica vez: justo cuando el boton aparezca en el navegador
React.useEffect(()=>{
    const id = requestAnimationFrame (() => setMounted(true))
    //Funcion de limpieza, si el componente se destruye antes de que se ejecue el cuadro de
    //animación, calcela la paticion para evitar fugar de memoria en en navegador
    return () => cancelAnimationFrame(id)
}, [])

    return(
        <ThemeTogglerPrimitive
            theme={theme as ThemeSelection}
            resolvedTheme={resolvedTheme as Resolved}
            setTheme={setTheme}
            direction={direction}
            onImmediateChange={onImmediateChange}
        >
            {({effective, resolved, toggleTheme}) =>(
                <button
                data-slot="theme-toggler-button"
                type='button'
                className={cn(buttonVariants({variant, size, className}))}
                onClick={(e) => {
                    onClick?.(e)
                    toggleTheme(getNextTheme(effective, modes))
                }}
                suppressHydrationWarning
                aria-busy={!mounted}
                {...props}
                >
                    {mounted ?(
                        getIcon(effective, resolved, modes)
                    ): (
                        <span className='size-6 shrink-0' aria-hidden/>
                    )}
                </button>
            )}
        </ThemeTogglerPrimitive>
    );
}

export {ThemeTogglerButton, type ThemeTogglerButtonProps}