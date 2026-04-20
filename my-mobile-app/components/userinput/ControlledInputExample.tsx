import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const ControlledInputExample = () => {
    const [text, setText] = useState('');

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Enter your name:</Text>
            <TextInput
                style={styles.input}
                placeholder="Type here..."
                value={text}
                onChangeText={setText} />
            <Text style={styles.output}>You typed: {text}</Text>
        </View>
    )
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: '#F9F9F9'
    },
    label: {
        fontSize: 16,
        marginBottom: 8
    },
    input: {
        borderColor: '#CCC',
        borderWidth: 1,
        padding: 10,
        borderRadius: 6,
        backgroundColor: '#FFF',
        marginBottom: 20
    },
    output: {
        fontSize: 16,
        color: '#333'
    }
});

export default ControlledInputExample;