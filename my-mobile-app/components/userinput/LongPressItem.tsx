import React from "react";
import { Alert, StyleSheet, Text, TouchableOpacity } from "react-native";

const LongPressItem = ({ item }: any) => (
    <TouchableOpacity
        style={styles.item}
        onPress={() => console.log("Viewed item")}
        onLongPress={() => {
            Alert.alert(
                'Options',
                'Choose an action',
                [
                    { text: 'Edit', onPress: () => console.log('Edit pressed') },
                    { text: 'Delete', onPress: () => console.log('Delete pressed') },
                    { text: 'Cancel', style: 'cancel' }
                ]
            )
        }
        }
        delayLongPress={500}
        activeOpacity={0.6}>
        <Text style={styles.text}>{item.title}</Text>
    </TouchableOpacity>
)

const styles = StyleSheet.create({
    item: {
        padding: 16,
        backgroundColor: '#F2F2F2',
        marginVertical: 8,
        borderRadius: 6
    },
    text: {
        fontSize: 16
    }
});

export default LongPressItem;