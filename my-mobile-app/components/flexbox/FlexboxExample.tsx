import React from "react";
import { StyleSheet, View } from "react-native";

const FlexboxExample = () => {
    return (
        <View style={styles.container}>
            <View style={styles.box} />
            <View style={styles.box} />
            <View style={styles.box} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: '#F5FCFF',
        padding: 20
    },
    box: {
        width: 80,
        height: 80,
        backgroundColor: '#3498db',
        borderRadius: 4
    }
});

export default FlexboxExample;