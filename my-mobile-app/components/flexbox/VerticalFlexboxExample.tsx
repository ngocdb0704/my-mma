import React from "react";
import { StyleSheet, View } from "react-native";

const VerticalFlexboxExample = () => {
    return (
        <View style={styles.container}>
            <View style={styles.box} />
            <View style={styles.box} />
            <View style={styles.box} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: '#F5FCFF',
        padding: 20
    },
    box: {
        width: 100,
        height: 100,
        backgroundColor: '#27AE60',
        borderRadius: 4,
        marginVertical: 10
    }
})

export default VerticalFlexboxExample;