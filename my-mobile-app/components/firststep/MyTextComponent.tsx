import React from 'react';
import { Text, View } from "react-native";

const MyTextComponent = () => {
    return (
        <View>
            <Text style={{ fontSize: 20 }}>Hello, React Native!</Text>
            <Text style={{ color: 'blue' }}>This is a basic text component</Text>
        </View>
    )
}

export default MyTextComponent;