import styled from "styled-components/native";
import { flexCenter, shadowEffect } from "../styles";


const Button = styled.TouchableOpacity`
    padding: 10px 15px;
    border-radius: 5px;
    align-items: center;
`;

const ButtonText = styled.Text`
    color: white;
    font-weight: bold;
`;

const PrimaryButton = styled(Button)`
    background-color: #3498db;
    color: white;
`;

const SuccessButton = styled(Button)`
    background-color: #2ECC71;
    color: white;
`;

const DangerButton = styled(Button)`
    background-color: #E74C3C;
    color: white;
`;

const StyledButon = styled.TouchableOpacity<{ variant: 'primary' | 'success' | 'danger' }>`
    padding: 10px 15px;
    border-radius: 5px;
    align-items: center;
    background-color: ${({ variant }) => {
        switch (variant) {
            case 'success': return '#2ECC71';
            case 'danger': return '#E74C3C';
            default: return '#3498DB';
        }
    }};
`;

const lightTheme = {
    background: '#ffffff',
    text: '#000000',
    primary: '#3498DB'
};

const darkTheme = {
    background: '#121212',
    text: '#ffffff',
    primary: '#2980B9'
}

const Card = styled.View`
    ${shadowEffect}
    ${flexCenter}
    background-color: white;
    border-radius: 10px;
    padding: 20px;
`

export {
    Button,
    ButtonText,
    PrimaryButton,
    SuccessButton,
    DangerButton,
    lightTheme,
    darkTheme,
    Card
};