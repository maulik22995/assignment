
import { ColorSchemeName } from 'react-native/types';

export const color = {
    dark: {
      backgroundColor: '#000000', // light grey
      primaryColor: '#1ca3ec', // bright blue
      secondaryColor: '#dcdcdc', // dark grey
      textColor: '#ffffff', // off-white
      errorColor: '#FF2C2C',
      dividerColor: '#dcdcdc',
      btnTextColor: '#000000',
    },
    light: {
      backgroundColor: '#ffffff', // grey
      primaryColor: '#1ca3ec', // blue
      secondaryColor: '#6c757d', // off-white
      textColor: '#000000', // dark grey
      errorColor: '#FF2C2C',
      dividerColor: '#dcdcdc',
      btnTextColor: '#ffffff',
    },
}
export type Palette = (typeof color)[keyof typeof color];

export type Theme = ColorSchemeName | keyof typeof color;