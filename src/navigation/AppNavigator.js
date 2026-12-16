import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import EncountersScreen from '../screens/EncountersScreen';
import DetailsScreen from '../screens/DetailsScreen';
import NicknameScreen from '../screens/NicknameScreen';
import CollectionScreen from '../screens/CollectionScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const header = {
  headerStyle: { backgroundColor: colors.primary },
  headerTintColor: '#fff',
};

const icon = (emoji) => ({ focused }) => <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>{emoji}</Text>;

function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ ...header, tabBarActiveTintColor: colors.primary }}>
      <Tab.Screen name="Encontros" component={EncountersScreen} options={{ title: 'Avistamentos', tabBarIcon: icon('🔎') }} />
      <Tab.Screen name="MeusPokemon" component={CollectionScreen} options={{ title: 'Meus Pokémon', tabBarIcon: icon('🎒') }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={header}>
        <Stack.Screen name="Inicio" component={Tabs} options={{ headerShown: false, title: 'Início' }} />
        <Stack.Screen name="Detalhes" component={DetailsScreen} />
        <Stack.Screen name="Apelido" component={NicknameScreen} options={{ title: 'Registrar captura' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
