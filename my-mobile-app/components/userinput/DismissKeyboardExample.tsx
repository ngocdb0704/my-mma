import React, { useState } from "react";
import { Keyboard, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from "react-native";

const DismissKeyboardExample = () => {
    const [input, setInput] = useState('');

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.container}>
                <Text style={styles.label}>Tap outside to dismiss the keyboard</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Type something..."
                    value={input}
                    onChangeText={setInput} />
            </View>
        </TouchableWithoutFeedback>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: '#F0F0F0'
    },
    label: {
        marginBottom: 10,
        fontSize: 16
    },
    input: {
        backgroundColor: '#FFF',
        padding: 10,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#CCC'
    }
});

export default DismissKeyboardExample;