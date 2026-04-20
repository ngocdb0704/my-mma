import { Button, Text, View } from "react-native";
import { useApp } from "../../hooks/useApp"

const UserProfile = () => {
    const { state, dispatch } = useApp();

    const handleLogin = () => {
        const userData = { name: 'Alice', email: 'alice@gmail.com' };
        dispatch({ type: `UPDATE_USER`, payload: userData })
    }

    return (
        <View>
            <Text>{state.user ? state.user.name : 'Not logged in'}</Text>
            <Button title="Login as Alice" onPress={handleLogin} />
        </View>
    )
}

export default UserProfile;