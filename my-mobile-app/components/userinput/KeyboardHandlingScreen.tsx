import React, { useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from "react-native";

const KeyboardHandlingScreen = () => {
    const [text, setText] = useState('');
    return (
        <KeyboardAvoidingView style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
                <View style={styles.innerContainer}>
                    <Text style={styles.label}>Enter your name:</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Type here..."
                        value={text}
                        onChangeText={setText} />
                    <Text style={styles.output}>You typed: {text}</Text>
                </View>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#F9F9F9'
    },
    innerContainer: {
        padding: 20,
        alignItems: 'center'
    },
    label: {
        fontSize: 16,
        marginBottom: 8
    },
    input: {
        width: '100%',
        borderColor: '#CCC',
        borderWidth: 1,
        padding: 12,
        borderRadius: 6,
        backgroundColor: '#FFF',
        marginBottom: 20
    },
    output: {
        fontSize: 16,
        color: '#333'
    }
});

export default KeyboardHandlingScreen;