import React from "react";
import { Button, View } from "react-native";

const MyButtonComponent = () => {
    return (
        <View style={{ margin: 20 }}>
            <Button
                title="Press Me"
                onPress={() => alert('Button Pressed!')}
            />
        </View>
    )
}

export default MyButtonComponent;