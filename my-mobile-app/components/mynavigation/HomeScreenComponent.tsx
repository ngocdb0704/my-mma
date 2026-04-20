import React, { useContext } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { AuthContext } from "../../context/AuthContext";
import { useAuth } from "../../hooks/useAuth";

const HomeScreen = ({ navigation }: any) => {
    const { user, login, logout } = useAuth();

    return (
        // <View style={styles.screen}>
        //     <Text style={styles.text}>Home Screen</Text>
        //     {/* <Button title="Go to Details" onPress={() => navigation.navigate('Details')} /> */}

        //     {/* <Text style={styles.text}>Welcome to the main screen!</Text>
        //     <Button title="Open Drawer"
        //         onPress={() => navigation.openDrawer()} /> */}

        //     <Text style={styles.text}>Welcome to the home screen!</Text>
        // </View>

        // <View style={styles.screen}>
        //     <Text style={styles.title}>Home Screen</Text>
        // <Text style={styles.text}>Welcome to the main screen!</Text>
        // <Button title="Open Drawer"
        //     onPress={() => navigation.openDrawer()} />
        // </View>

        <View>
            {user ? (
                <>
                    <Text>Welcome, {user.name}</Text>
                    <Button title="Logout" onPress={logout} />
                </>
            ) : (
                <Button title="Login as John" onPress={() => login('John')} />
            )}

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

export default HomeScreen;