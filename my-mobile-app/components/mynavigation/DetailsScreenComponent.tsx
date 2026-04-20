import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

const DetailsScreen = ({ navigation }: any) => {
    return (
        <View style={styles.screen}>
            <Text style={styles.text}>Details Screen</Text>
            <Button title="Go back" onPress={() => navigation.goBack()} />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    text: {
        fontSize: 20,
        marginBottom: 20
    }
});

export default DetailsScreen;