import { createGlobalStyle } from "styled-components"

export const GlobalStyles = createGlobalStyle`
    body {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        outline: none;
    }

    * {
        font-family: "Roboto", sans-serif;
    }
`

export default GlobalStyles
// quando se vai exportar só uma coisa, se utiliza o default e não precisa colocar as {} no import