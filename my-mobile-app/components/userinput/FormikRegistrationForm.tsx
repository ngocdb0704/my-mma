import React from "react";
import { Formik } from "formik";
import * as Yup from 'yup';
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

const validationSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string().min(6, 'Min 6 characters').required('Password is required')
});

const FormikRegistrationForm = () => {
    return (
        <Formik
            initialValues={{ name: '', email: '', password: '' }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
                console.log('Form Data:', values);
                Alert.alert('Success', 'Form submitted sucessfully!');
            }}>
            {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                <View style={styles.container}>
                    <TextInput
                        style={styles.input}
                        placeholder="Name"
                        onChangeText={handleChange('name')}
                        onBlur={handleBlur('name')}
                        value={values.name} />

                    {touched.name && errors.name &&
                        <Text style={styles.error}>
                            {errors.name}
                        </Text>
                    }

                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        secureTextEntry
                        onChangeText={handleChange('password')}
                        onBlur={handleBlur('password')}
                        value={values.password} />
                    {touched.password && errors.name &&
                        <Text style={styles.error}>
                            {errors.password}
                        </Text>}

                    <Button title="Register" onPress={() => handleSubmit()} />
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
        borderWidth: 1,
        borderColor: '#CCC',
        padding: 12,
        borderRadius: 6,
        marginBottom: 10,
        backgroundColor: '#FFF'
    },
    error: {
        color: 'red',
        marginBottom: 10
    }
});

export default FormikRegistrationForm;