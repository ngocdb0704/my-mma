import { StyleSheet } from "react-native"
import { css } from "styled-components"

export const globalStyples = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
        backgroundColor: '#F0F0F0',
    },
    text: {
        color: 'blue',
        fontSize: 20
    }
})

export const shadowEffect = css`
    shadow-color: #000;
    shadow-offset: 0px 2px;
    shadow-opacity: 0.25;
    shadow-radius: 3.84px;
    elevation: 5;
`

export const flexCenter = css`
    display: flex;
    align-items: center;
    justify-content: center;
`