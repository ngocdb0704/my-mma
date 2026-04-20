import { Formik } from "formik";
import React from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";

const LoginForm = () => {
    return (
        <Formik initialValues={{ email: '', password: '' }}
            onSubmit={(values) => { console.log('Form submitted with:', values) }}>
            {({ handleChange, handleBlur, handleSubmit, values }) => (
                <View style={styles.container}>
                    <TextInput
                        style={styles.input}
                        onChangeText={handleChange('email')}
                        onBlur={handleBlur('email')}
                        value={values.email}
                        placeholder="Email"
                        keyboardType="email-address" />
                    <TextInput
                        style={styles.input}
                        onChangeText={handleChange('password')}
                        onBlur={handleBlur('password')}
                        value={values.password}
                        placeholder="Password"
                        secureTextEntry />
                    <Button onPress={() => handleSubmit()} title="Login" />
                </View>
            )}
        </Formik>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        justifyContent: 'center',
        flex: 1
    },
    input: {
        height: 40,
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: 15,
        padding: 10,
        fontSize: 16
    }
});

export default LoginForm;