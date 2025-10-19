import React from 'react';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Écrans et composants (ajouts pour l'authentification)
import Connexion from './src/Screens/Connexion'; // Votre écran de connexion
import CreationCompte from './src/Screens/CreationCompte'; // Écran d'inscription (créez-le si non existant)
import ForgotPassword from './src/Screens/ForgotPassword'; // Écran mot de passe oublié (créez-le si non existant)

// Autres écrans et composants (inchangés) + AJOUT pour CreationStartup et Join
import MenuLateral from './src/navigations/MenuLateral';
import succesStories from './src/Screens/succesStories';
import FlatsStartup from './src/Screens/FlatsStartup';
import StartupDetails from './src/components/StartupDetails';
import EmploiList from './src/Screens/Emploi';
import OffreDetailsEmploi from './src/components/OffreEmploiDetails';
import OffreList from './src/Screens/Stage';
import OffreDetailsStage from './src/components/OffreStageDetails';
import FormationList from './src/Screens/FormationList';
import FormationDetails from './src/components/FormationDetails';
import SuccessStoriesDetails from './src/components/SuccessStoriesDetails';
import CreationStartup from './src/Screens/CreationStartup'; // NOUVEAU : Import de l'écran de création
import Join from './src/Screens/Join'; // NOUVEAU : Import de l'écran Join (ajuste le chemin si nécessaire)

// Stacks (ajout d'un MainStack pour l'auth + tabs)
const MainStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const PlusStack = createNativeStackNavigator();
const StageStack = createNativeStackNavigator();
const EmploiStack = createNativeStackNavigator();
const FormationStack = createNativeStackNavigator();
const StartupStack = createNativeStackNavigator();
const SuccessStack = createNativeStackNavigator(); // Ajout pour Success avec détails

// Stack pour la section "Plus" (inchangé)
function PlusStackNavigator() {
  return (
    <PlusStack.Navigator>
      <PlusStack.Screen
        name="PlusHome"
        component={MenuLateral}
        options={{ title: 'Plus', headerShown: false }}
      />
    </PlusStack.Navigator>
  );
}

// Stack Startups (liste + détails + AJOUT CreationStartup et Join)
function StartupStackNavigator() {
  return (
    <StartupStack.Navigator screenOptions={{ headerShown: true }}>
      <StartupStack.Screen
        name="StartupList"
        component={FlatsStartup}
        options={{ title: 'Startups' }}
      />
      <StartupStack.Screen
        name="StartupDetails"
        component={StartupDetails}
        options={{ title: 'Détail Startup' }}
      />
      {/* NOUVEAU : Écran pour créer une startup */}
      <StartupStack.Screen
        name="CreationStartup"
        component={CreationStartup}
        options={{ title: 'Créer une Startup' }}
      />
      {/* NOUVEAU : Écran pour rejoindre une startup */}
      <StartupStack.Screen
        name="Join"
        component={Join}
        options={{ title: 'Rejoindre une Startup' }}
      />
    </StartupStack.Navigator>
  );
}

// Stack Stage (liste + détails, inchangé)
function StageStackNavigator() {
  return (
    <StageStack.Navigator screenOptions={{ headerShown: true }}>
      <StageStack.Screen
        name="StageList"
        component={OffreList}
        options={{ title: 'Offres de Stage' }}
      />
      <StageStack.Screen
        name="DetailsStage"
        component={OffreDetailsStage}
        options={{ title: 'Détail Offre de Stage' }}
      />
    </StageStack.Navigator>
  );
}

// Stack Emploi (liste + détails, inchangé)
function EmploiStackNavigator() {
  return (
    <EmploiStack.Navigator screenOptions={{ headerShown: true }}>
      <EmploiStack.Screen
        name="EmploiList"
        component={EmploiList}
        options={{ title: "Offres d'Emploi" }}
      />
      <EmploiStack.Screen
        name="OffreEmploiDetails"
        component={OffreDetailsEmploi}
        options={{ title: "Détail Offre d'Emploi" }}
      />
    </EmploiStack.Navigator>
  );
}

// Stack Formation (liste + détails, inchangé)
function FormationStackNavigator() {
  return (
    <FormationStack.Navigator screenOptions={{ headerShown: true }}>
      <FormationStack.Screen
        name="FormationList"
        component={FormationList}
        options={{ title: 'Formations' }}
      />
      <FormationStack.Screen
        name="FormationDetails"
        component={FormationDetails}
        options={{ title: 'Détail Formation' }}
      />
    </FormationStack.Navigator>
  );
}

// Stack Success (ajouté pour cohérence avec détails)
function SuccessStackNavigator() {
  return (
    <SuccessStack.Navigator screenOptions={{ headerShown: true }}>
      <SuccessStack.Screen
        name="SuccessStories"
        component={succesStories}
        options={{ title: 'Success Stories' }}
      />
      <SuccessStack.Screen
        name="SuccessStoriesDetails"
        component={SuccessStoriesDetails}
        options={{ title: 'Détail Success Story' }}
      />
    </SuccessStack.Navigator>
  );
}

// Fonction pour les onglets principaux (après connexion)
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#6200ee',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: { backgroundColor: '#fff' },
      }}
    >
      <Tab.Screen
        name="Startups"
        component={StartupStackNavigator}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="rocket" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Stage"
        component={StageStackNavigator}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="school" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Emploi"
        component={EmploiStackNavigator}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="briefcase" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Formation"
        component={FormationStackNavigator}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="book-open" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Success"
        component={SuccessStackNavigator} // Utilise le nouveau stack au lieu de directement succesStories
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="airplane" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Plus"
        component={PlusStackNavigator}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="dots-horizontal" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Composant principal avec la pile d'authentification
export default function App() {
  return (
    <NavigationContainer>
      <MainStack.Navigator initialRouteName="Connexion">
        <MainStack.Screen
          name="Connexion"
          component={Connexion}
          options={{ headerShown: false }} // Cache le header pour l'écran de login
        />
        <MainStack.Screen
          name="CreationCompte"
          component={CreationCompte}
          options={{ title: 'Créer un compte' }}
        />
        <MainStack.Screen
          name="ForgotPassword"
          component={ForgotPassword}
          options={{ title: 'Mot de passe oublié' }}
        />
        <MainStack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }} // Cache le header pour les onglets
        />
      </MainStack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    textAlign: 'center',
    padding: 20,
  },
});
