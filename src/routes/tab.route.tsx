/*npm install @react-navigation/native
npm install @expo/vector-icons
npx expo install react-native-screens react-native-safe-area-context
npm install @react-navigation/drawer
npm i react-native-worklets@0.5.1*/

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { MainPage } from "../pages/mainPage";
import { AntDesign, Feather, MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";

import { ApiPage } from "../pages/apiPage";
import InputPage from "../pages/inputPage";


export default function TabRoutes() { 

    const Tab = createBottomTabNavigator();

    return(
       <NavigationContainer>
            <Tab.Navigator>
                <Tab.Screen
                    name="home"
                    component={MainPage}
                    options={{
                        tabBarIcon: ({color, size}) => <Feather name="home" color={color} size={size} />
                    }}
                />
                <Tab.Screen
                    name="input"
                    component={InputPage}
                    options={{
                        tabBarIcon: ({color, size}) => <MaterialIcons name="input" color={color} size={size} />
                    }}
                />
                <Tab.Screen
                    name="api"
                    component={ApiPage}
                    options={{
                        tabBarIcon: ({color, size}) => <AntDesign name="api" color={color} size={size} />
                    }}
                />
            </Tab.Navigator>
       </NavigationContainer>
    )
}