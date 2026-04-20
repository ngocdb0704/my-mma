import React from "react";
import { Alert, Platform, StyleSheet, Text, TouchableNativeFeedback, TouchableOpacity, View } from "react-native";

const ButtonWithFeedback = () => {
    const handlePress = () => {
        Alert.alert('Pressed!');
    };

    if (Platform.OS === 'android') {
        return (
            <TouchableNativeFeedback onPress={handlePress}>
                <View style={styles.button}>
                    <Text style={styles.buttonText}>Android Button</Text>
                </View>
            </TouchableNativeFeedback>
        );
    }

    return (
        <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
            <View style={styles.button}>
                <Text style={styles.buttonText}>Press Me</Text>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#6200EE',
        padding: 12,
        borderRadius: 4,
        alignItems: 'center',
        margin: 10
    },
    buttonText: {
        color: '#FFF',
        fontSize: 16
    }
});

export default ButtonWithFeedback;