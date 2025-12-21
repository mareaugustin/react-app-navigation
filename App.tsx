

import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {createDrawerNavigator, DrawerContentScrollView, DrawerItem, DrawerItemList} from '@react-navigation/drawer'
import Icon from 'react-native-vector-icons/FontAwesome'
import Home from './src/screens/home/Home';
import AjouterEtudiant from './src/screens/home/Add';
import Statistiques from './src/screens/stats/Stats';
import Formulaire from './src/screens/Auth/Form';
// import Profile from './src/screens/drawer/Profile';
import Profile from './src/screens/drawer/Profile';
import Statut from './src/screens/drawer/Statut';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Deconnexion } from './src/logout/logout';

const AppStack = createNativeStackNavigator()
const HomeStack = createNativeStackNavigator()
const StatStack = createNativeStackNavigator()
const Tab = createBottomTabNavigator() 
const Drawer = createDrawerNavigator()


function HomeScreen(){
  return(
    <HomeStack.Navigator
      screenOptions={{headerShown: false}}
    >
      <HomeStack.Screen name='accueil' component={Home} />
      <HomeStack.Screen name='add-student' component={AjouterEtudiant} />
      <HomeStack.Screen name='profile' component={Profile} />
      <HomeStack.Screen name='statut' component={Statut} />
    </HomeStack.Navigator>
  )
}


function StatsScreen(){
  return(
    <StatStack.Navigator
      screenOptions={{headerShown: false}}
    >
      <StatStack.Screen name='stats' component={Statistiques}/>
    </StatStack.Navigator>
    )
}


function AppContent(){
  return(
    <Tab.Navigator
      screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Accueil') iconName = 'home';
              else if (route.name === 'Statistiques') iconName = 'dashboard';
              return <Icon name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: 'white',
            tabBarInactiveTintColor: 'gray',
            tabBarActiveBackgroundColor: 'blue',
            headerShown: false, 
          })}
    >
      <Tab.Screen name='Accueil' component={HomeScreen}/>
      <Tab.Screen name='Statistiques' component={StatsScreen}/>
    </Tab.Navigator>
  )
}



function CustomDrawerContent(props){
  return(
    <DrawerContentScrollView{...props}>
    <DrawerItemList{...props} />

      <DrawerItem 
        label='Profile'
        onPress={() =>
          props.navigation.navigate('tabs', {
            screen: 'Accueil',
            params: { screen: 'profile' },
          })
        }
      />

      <DrawerItem 
        label='Statut'
        onPress={() =>
          props.navigation.navigate('tabs', {
            screen: 'Accueil',
            params: { screen: 'statut' },
          })
        }
      />

      <DrawerItem 
        label='Déconnexion'
        onPress={()=>Deconnexion(props.navigation)}
      />
    </DrawerContentScrollView>
  )
}

function DrawerScreen(){
  return(
    <Drawer.Navigator
      drawerContent={(props)=><CustomDrawerContent{...props}/>}
      screenOptions={{
        drawerActiveBackgroundColor: '#cfebffff',
        drawerActiveTintColor: 'blue',
      }}
    > 
       <Drawer.Screen name='tabs' component={AppContent} options={{ headerShown: false, title: 'Accueil' }} />
    </Drawer.Navigator>
  )
}




export default function App() {

  return (
    <SafeAreaProvider style={{flex: 1}}>
      <StatusBar barStyle={'light-content'} />
      <NavigationContainer>
        <AppStack.Navigator screenOptions={{headerShown: false}}>
          <AppStack.Screen name='login' component={Formulaire} />
          <AppStack.Screen name='content' component={DrawerScreen} />
        </AppStack.Navigator>
      </NavigationContainer>
      
    </SafeAreaProvider>
  );
}

