import React from "react";
import { ScrollView, StyleSheet, Text } from "react-native";

const MyScrollViewComponent = () => {
    <ScrollView style={styles.ScrollView}>
        <Text style={styles.text}>Item 1</Text>
        <Text style={styles.text}>Item 2</Text>
        <Text style={styles.text}>Item 3</Text>
        <Text style={styles.text}>Item 4</Text>
    </ScrollView>
}

const styles = StyleSheet.create({
    ScrollView: {
        marginHorizontal: 20
    },
    text: {
        fontSize: 20,
        marginVertical: 10
    }
});

export default MyScrollViewComponent;