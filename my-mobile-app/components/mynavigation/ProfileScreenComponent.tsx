import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

const ProfileScreen = ({ navigation }: any) => {
    return (
        <View style={styles.screen}>
            <Text style={styles.title}>Profile Screen</Text>
            <Text style={styles.text}>This is your user profile</Text>
            {/* <Button title="Open Drawer" onPress={() => navigation.openDrawer()} /> */}
        </View>
    )
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16
    },
    text: {
        fontSize: 16,
        marginBottom: 24,
        textAlign: 'center'
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },

});

export default ProfileScreen;