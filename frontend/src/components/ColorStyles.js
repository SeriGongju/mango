import { createGlobalStyle } from "styled-components";

export const ColorStyles = createGlobalStyle`
  :root {
    /* Brand */
    --color-primary: #FF9400;
    --color-primary-50: #FFF3E0;
    --color-primary-100: #FFDFB1;
    --color-primary-hover: #F57C00;
    --color-primary-pressed: #EF6C00;
    --color-secondary: #183B56;
    --color-secondary-25: #F9FAFC;
    --color-secondary-50: #EDEFF1;

    /* Text */
    --color-text-primary: #18171C;
    --color-text-secondary: #404040;
    --color-text-tertiary: #666666;
    --color-text-disabled: #B3B3B3;
    --color-text-white: #FFFFFF;

    /* Grayscale */
    --color-gray-0: #FFFFFF;
    --color-gray-50: #FAFAFA;
    --color-gray-100: #F5F5F5;
    --color-gray-200: #EDEDED;

     /*status*/
    --color-error: #DE3412;
  }
   
`;
