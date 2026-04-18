// styled.d.ts
import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    size: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
      xxl: string;
    };
    device: {
      xs: string;
      sm: string;
      md: string;
      mdmax: string;
      lg: string;
      xl: string;
      xxl: string;
    };
    color: {
      white: string;
      darkBlue: string;
      lightBlue: string;
      cyanBlue: string;
      doveGray: string;
      resolutionBlue: string;
      error: string;
      footerBlue: string;
      footerBluehov: string;
      purpleBlue: string;
      boxShawdowoptions: string;
      optionBackground: string;
    };
  }
}