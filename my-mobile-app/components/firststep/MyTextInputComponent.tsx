import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const MyTextInputComponent = () => {
    const [text, setText] = useState('');
    return (
        <View style={styles.container}>
            <TextInput style={styles.input} placeholder="Enter some text" onChangeText={setText} value={text} />
            <Text>Yoy typed: {text}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 12,
        padding: 10
    },
});

export default MyTextInputComponent;