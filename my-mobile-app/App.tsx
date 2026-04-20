import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './components/mynavigation/HomeScreenComponent';
import DetailsScreen from './components/mynavigation/DetailsScreenComponent';
import { createDrawerNavigator } from '@react-navigation/drawer';
import ProfileScreen from './components/mynavigation/ProfileScreenComponent';
import SettingScreen from './components/mynavigation/SettingScreenComponent';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Button, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { globalStyples } from './components/styles';
import { ThemeProvider } from 'styled-components/native';
import { useReducer, useState } from 'react';
import { darkTheme, lightTheme } from './components/styledcomponents/StyledComponents';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import UserProfile from './components/userprofile/UserProfile';
import { Provider } from 'react-redux'
import { store } from './components/redux/store';
import Counter from './components/redux/Counter';
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();
export default function App() {

  const theme = useColorScheme();
  const [isDark, setIsDark] = useState(false);

  type State = {
    count: number;
  };

  type Action = {
    type: 'increment' | 'decrement';
  };

  const reducer = (state: State, action: Action): State => {
    switch (action.type) {
      case 'increment':
        return { count: state.count + 1 };
      case 'decrement':
        return { count: state.count - 1 };
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    // <NavigationContainer>
    //   <Stack.Navigator>
    //     <Stack.Screen name='Home' component={HomeScreen} />
    //     <Stack.Screen name='Details' component={DetailsScreen} />
    //   </Stack.Navigator>
    // </NavigationContainer>

    // <NavigationContainer>
    //   <Drawer.Navigator initialRouteName='Home'
    //     screenOptions={{
    //       headerStyle: {
    //         backgroundColor: '#0891b2'
    //       },
    //       headerTintColor: '#fff',
    //       headerTitleStyle: {
    //         fontWeight: 'bold'
    //       },
    //       drawerActiveTintColor: '#0891b2',
    //       drawerLabelStyle: {
    //         fontSize: 16,
    //       }
    //     }}>
    //     <Drawer.Screen name='Home' component={HomeScreen} options={{ title: 'Home', drawerLabel: 'Home' }} />
    //     <Drawer.Screen name='Profile' component={ProfileScreen} options={{ title: 'My Profile', drawerLabel: 'Profile' }} />
    //     <Drawer.Screen name='Settings' component={SettingScreen} options={{ title: 'Settings', drawerLabel: 'Settings' }} />
    //   </Drawer.Navigator>
    // </NavigationContainer>

    // <NavigationContainer>
    //   <Tab.Navigator screenOptions={({ route }) => ({
    //     tabBarIcon: ({ focused, color, size }) => {
    //       let iconName: any;
    //       if (route.name === 'Home') {
    //         iconName = focused ? 'home' : 'home-outline';
    //       } else if (route.name === 'Profile') {
    //         iconName = focused ? 'person' : 'person-outline';
    //       } else if (route.name === 'Settings') {
    //         iconName = focused ? 'settings' : 'settings-outline';
    //       }

    //       return <Ionicons name={iconName} size={size} color={color} />;
    //     },
    //     tabBarActiveTintColor: '#007AFF',
    //     tabBarInactiveTintColor: 'gray',
    //     headerShown: true
    //   })}>
    //     <Tab.Screen name='Home' component={HomeScreen} />
    //     <Tab.Screen name='Profile' component={ProfileScreen} />
    //     <Tab.Screen name='Settings' component={SettingScreen} />
    //   </Tab.Navigator>
    // </NavigationContainer>

    // <View style={[styles.container, theme === 'dark' && styles.darkContainer]}>
    //   <Text style={[styles.text, theme === 'dark' && styles.darkText]}>
    //     Hello, World!
    //   </Text>
    // </View>

    // <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
    //   <button onClick={() => setIsDark(!isDark)}>
    //     Toggle {isDark ? "Light" : "Dark"} Mode
    //   </button>
    //   <View style={[styles.container, isDark && styles.darkContainer]}>
    //     <Text style={[styles.text, isDark && styles.darkText]}>
    //       Hello, World!
    //     </Text>
    //   </View>
    // </ThemeProvider>

    // <View>
    //   <Text>{state.count}</Text>

    //   <Button title="+" onPress={() => dispatch({ type: 'increment' })} />
    //   <Button title="-" onPress={() => dispatch({ type: 'decrement' })} />
    // </View>

    // <AuthProvider>
    //   <HomeScreen/>
    // </AuthProvider>

    // <AppProvider>
    //   <UserProfile />
    // </AppProvider>


    <Provider store={store}>
        <Counter/>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  darkContainer: {
    backgroundColor: '#121212',
  },
  text: {
    fontSize: 24,
    color: '#000000',
  },
  darkText: {
    color: '#FFFFFF',
  },
});


