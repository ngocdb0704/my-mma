import React from "react";
import { Alert, StyleSheet, Text, TouchableOpacity } from "react-native";

const SimpleButton = () => {
    <TouchableOpacity
        style={styles.button}
        onPress={() => Alert.alert('Pressed!')}
        activeOpacity={0.6}>
        <Text style={styles.buttonText}> Press Me</Text>
    </TouchableOpacity>
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#007BFF',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center'
    },
    buttonText: {
        color: '#FFF',
        fontSize: 16
    }
});

export default SimpleButton;