// src/Screens/Connexion.js
import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  useWindowDimensions,
} from 'react-native';
import { Card } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import MessageAcceuil from '../components/MessageAcceuil';
import ChampFormulaire from '../components/ChampFormulaire';
import BoutonConnexion from '../components/BoutonConnexion';
import Copyright from '../components/Copyright'; // Correction : "Copyright" au lieu de "Copyriht"
import images from '../assets';

export default function Connexion() {
  const navigation = useNavigation();
  const { height, width } = useWindowDimensions();
  const isPortrait = height >= width;

  const handleLogin = () => navigation.navigate('MainTabs');
  const handleForgotPassword = () => navigation.navigate('ForgotPassword');
  const handleRegister = () => navigation.navigate('CreationCompte');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingVertical: 20,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Card
          style={[
            styles.card,
            { maxHeight: height * 0.9 },
            !isPortrait && styles.cardLandscape,
          ]}
        >
          <MessageAcceuil
            message="Bienvenu à l'accueil"
            tailleMessage={24}
            couleurMessage="#1a1a1a"
            poidsMessage="700"
          />

          <Image
            source={images.profilHomme}
            style={styles.profileImage}
            resizeMode="contain"
            accessible
            accessibilityLabel="Profile Icon"
          />

          <View style={styles.formContainer}>
            <ChampFormulaire
              labelChamp="Votre email"
              _recupererValeurChamp={(text) => console.log(text)}
              typeClavier="email-address"
            />
            <ChampFormulaire
              labelChamp="Mot de passe"
              _recupererValeurChamp={(text) => console.log(text)}
              securise={true}
            />
          </View>

          <BoutonConnexion
            titre="Se connecter"
            _action={handleLogin}
            couleurDeFond="#4CAF50"
            hauteur={48}
            tailleTitre={16}
            epaisseurTitre="600"
          />

          <View style={styles.linkContainer}>
            <BoutonConnexion
              titre="Mot de passe oublié ?"
              _action={handleForgotPassword}
              couleurDeFond="transparent"
              couleurTitre="#1976D2"
              epaisseurTitre="500"
              tailleTitre={14}
            />
            <BoutonConnexion
              titre="Créer un compte"
              _action={handleRegister}
              couleurDeFond="transparent"
              couleurTitre="#1976D2"
              epaisseurTitre="500"
              tailleTitre={14}
            />
          </View>

          <Copyright // Correction : "Copyright" au lieu de "Copyriht"
            nomEntreprise="KJS Groupe"
            anneeEnCours={2024}
            espaceHaut={20}
            espaceBas={10}
          />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    margin: 12,
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    width: '90%',
    maxWidth: 420,
    alignSelf: 'center',
  },
  cardLandscape: {
    width: '70%',
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginLeft: 100,
  },
  formContainer: {
    width: '100%',
    gap: 10,
    marginBottom: 16,
    marginLeft: 40,
  },
  linkContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    width: '100%',
    marginVertical: 12,
  },
});
