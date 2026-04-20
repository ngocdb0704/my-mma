import React from "react";
import { Animated, PanResponder, StyleSheet, Text } from "react-native";

const SwipeableCard = ({ onDismiss = () => console.log('Card dismessed') }) => {
    const position = new Animated.ValueXY();
    const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderMove: (e, gesture) => {
            position.setValue({ x: gesture.dx, y: 0 });
        },
        onPanResponderRelease: (e, gesture) => {
            if (Math.abs(gesture.dx) > 120) {
                Animated.timing(position, {
                    toValue: { x: gesture.dx > 0 ? 500 : -500, y: 0 },
                    duration: 300,
                    useNativeDriver: true
                }).start(onDismiss);
            } else {
                Animated.spring(position, {
                    toValue: { x: 0, y: 0 },
                    useNativeDriver: true,
                }).start();
            }
        }
    });

    return (
        <Animated.View style={[styles.card, { transform: position.getTranslateTransform() }]} {...panResponder.panHandlers}>
            <Text style={styles.text}>Swipe Me Left Or Right</Text>
        </Animated.View>
    )
}

const styles = StyleSheet.create({
    card: {
        width: '80%',
        height: 150,
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        elevation: 4,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginVertical: 20
    },
    text: {
        fontSize: 18,
        fontWeight: 'bold'
    }
})

export default SwipeableCard;