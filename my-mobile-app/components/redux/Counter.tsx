import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { decrement, increment } from "./counterSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/useCounter";

const Counter = () => {
    const count = useAppSelector(state => state.counter);
    const dispatch = useAppDispatch();

    return (
        <View style={styles.container}>
            <Text style={styles.countText}>Count: {count}</Text>
            <View style={styles.buttonContainer}>
                <Button title="Increment" onPress={() => dispatch(increment())} />
                <Button title="Decrement" onPress={() => dispatch(decrement())} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    countText: {
        fontSize: 24,
        marginBottom: 20,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: 200,
    },
})


export default Counter;