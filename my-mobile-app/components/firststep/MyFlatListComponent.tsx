import React from "react";
import { FlatList, StyleSheet, Text } from "react-native";

const MyFlatListComponent = () => {
    const data = [
        { key: 'Item 1' },
        { key: 'Item 2' },
        { key: 'Item 3' },
        { key: 'Item 4' }
    ];

    return (
        <FlatList
            data={data}
            renderItem={
                ({ item }) =>
                    <Text style={styles.item}>
                        {item.key}
                    </Text>
            }
        />
    )
}

const styles = StyleSheet.create({
    item: {
        padding: 10,
        fontSize: 18,
        height: 44
    }
});

export default MyFlatListComponent;