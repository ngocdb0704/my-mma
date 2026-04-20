import React from "react";
import { Image, View } from "react-native";
const MyImageComponent = () => {
    return (
        <View>
            <Image source={require('./cop.png')} style={{ width: 200, height: 200 }} />
            <Image source={{ uri: 'https://example.com/remoteImage.png' }} style={{ borderRadius: 10 }} />
        </View>
    )
}

export default MyImageComponent;