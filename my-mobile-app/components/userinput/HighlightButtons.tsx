import React from "react";
import { Alert, StyleSheet, Text, TouchableHighlight, View } from "react-native";

const HighlightButton = () => {
    const handlePress = () => {
        Alert.alert('Button Pressed!');
    };

    return (
        <View style={styles.container}>
            <TouchableHighlight
                style={styles.button}
                underlayColor={'#0056B3'}
                onPress={handlePress}>
                <Text style={styles.buttonText}>Press Me</Text>
            </TouchableHighlight>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    button: {
        backgroundColor: '#007BFF',
        padding: 12,
        borderRadius: 8
    },
    buttonText: {
        color: '#FFF',
        fontSize: 16,
        textAlign: 'center'
    }
});

export default HighlightButton;