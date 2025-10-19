import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import {
  View,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Image,
  Alert, // Ajout pour afficher des alertes (erreurs/succès)
} from 'react-native';
import { useNavigation } from '@react-navigation/native'; // Pour navigation

// Import des images locales (ajuste le path si ce n'est pas exact)
import images from '../assets/index'; // Ou '../assets/images' basé sur ton setup

// Couleurs du thème (orange, bleu, vert, blanc, noir – conservées pour le thème KJS Groupe)
const COULEUR_BLEU = '#0077B5'; // Accents (ex. ombres)
const COULEUR_ORANGE = '#FF5722'; // Highlights (ex. boutons, bordures)
const COULEUR_VERT = '#4CAF50'; // Boutons positifs (ex. S'inscrire)
const COULEUR_BLANC = '#FFFFFF'; // Fonds (ex. card)
const COULEUR_NOIR = '#000000'; // Fond sombre (arrière-plan principal)

// Composant LogoLispy avec image locale (utilise images.ginhoSong comme exemple – change pour ton logo réel)
const LogoLispy = () => (
  <Image
    source={images.ginhoSong} // Change pour images.profilHomme ou une autre si c'est ton logo
    style={styles.logoImage}
    resizeMode="contain" // Pour un affichage propre sur mobile/web
    onError={(error) => console.log('Erreur chargement image:', error)} // Debug pour chargement image
    // Fallback si image ne charge pas
    defaultSource={{ uri: 'placeholder' }} // Ou un require pour un placeholder local
  />
);

const Inscription = () => {
  // États pour les champs du formulaire (ajoutés pour stocker les valeurs)
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [universite, setUniversite] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [type, setType] = useState(''); // "Etudiant" ou "Diplome" (renommé de selectionner pour clarté)

  // État pour l'animation de succès
  const [showSuccess, setShowSuccess] = useState(false);
  const successAnim = useRef(new Animated.Value(0)).current; // Animation pour le message de succès

  // États et hooks existants
  const { height, width } = useWindowDimensions(); // Pour responsivité (mobile/tablette/desktop/web)
  const isPortrait = height >= width;
  const navigation = useNavigation(); // Pour gérer les options de navigation

  // Breakpoints responsive (adapté pour web et mobile)
  const isMobile = width < 600 || Platform.OS !== 'web'; // Considère mobile si petit écran ou non-web
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;
  const fontSizeTitle = isDesktop ? 32 : isTablet ? 28 : 24;
  const paddingCard = isDesktop ? 24 : isTablet ? 16 : 12; // Réduit pour moins d'espaces
  const cardWidth = isDesktop ? '60%' : isTablet ? '80%' : '90%'; // Plus large sur web pour centrage
  const maxCardWidth = isDesktop ? 800 : isTablet ? 600 : 420;

  // Animations (conservées : fade-in/slide pour card, scale pour logo/boutons, cascade pour champs)
  const cardAnim = useRef(new Animated.Value(0)).current; // Animation pour la card entière
  const buttonScale1 = useRef(new Animated.Value(1)).current; // Scale pour bouton S'inscrire
  const buttonScale2 = useRef(new Animated.Value(1)).current; // Scale pour bouton Annuler
  const fieldAnims = Array(5).fill(0).map(() => useRef(new Animated.Value(0)).current); // Une anim par champ de formulaire

  // Nouvelles animations pour le titre et le mot motivateur (fade-in avec bounce)
  const titleAnim = useRef(new Animated.Value(0)).current; // Pour le titre principal
  const motivatorAnim = useRef(new Animated.Value(0)).current; // Pour le texte motivateur

  // Effet pour déclencher les animations au chargement
  useEffect(() => {
    // Animation de la card (fade-in et slide du haut)
    Animated.timing(cardAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Animations progressives des champs (effet cascade avec delay)
    fieldAnims.forEach((anim, index) => {
      Animated.timing(anim, {
        toValue: 1,
        duration: 400,
        delay: index * 100,
        useNativeDriver: true,
      }).start();
    });

    // Animation du titre (fade-in avec bounce)
    Animated.sequence([
      Animated.timing(titleAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(titleAnim, { // Petit bounce après fade-in
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    // Animation du mot motivateur (fade-in avec bounce, avec delay pour effet séquentiel)
    Animated.sequence([
      Animated.delay(300), // Délai pour apparaître après le titre
      Animated.timing(motivatorAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(motivatorAnim, { // Petit bounce
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Configuration de la navigation : Cacher complètement la header sur mobile, la maintenir sur web
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: Platform.OS === 'web' ? true : false, // Cache toute la header sur mobile
      headerBackVisible: Platform.OS === 'web' ? true : false, // Back button visible seulement sur web (si header est shown)
      headerBackTitleVisible: false, // Pas de texte "Back"
    });
  }, [navigation]);

  // Fonctions pour animer les boutons au press (feedback scale)
  const handlePressIn = (scaleAnim) => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      friction: 5,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = (scaleAnim) => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 5,
      useNativeDriver: true,
    }).start();
  };

  // Fonction pour déclencher l'animation de succès
  const startSuccessAnimation = () => {
    setShowSuccess(true);
    Animated.sequence([
      Animated.timing(successAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(successAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Disparaît après 2 secondes et navigue
      setTimeout(() => {
        setShowSuccess(false);
        navigation.navigate('Connexion');
      }, 2000);
    });
  };

  // Fonction pour soumettre le formulaire (intégration API avec fetch) – Avec logs debug et animation succès
  const handleInscription = async () => {
    console.log('handleInscription appelée ! Champs:', { nom, prenom, universite, email, motDePasse, type }); // Debug: Vérifie les valeurs

    if (!nom || !prenom || !email || !motDePasse || !type) {
      console.log('Validation échouée: Champs manquants'); // Debug
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires.');
      return;
    }

    const userData = {
      nom,
      prenom,
      universite, // Optionnel, peut être vide
      email,
      mot_de_passe: motDePasse,
      type,
    };

    console.log('Envoi de la requête fetch avec data:', userData); // Debug: Avant fetch

    // URL dynamique basée sur la plateforme
    const apiUrl = Platform.OS === 'web' 
      ? 'http://localhost:5000/api/register'  // Pour web (localhost sur la même machine)
      : 'http://10.164.75.53:5000/api/register'; // Pour mobile (ton IP locale ou émulateur)

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      console.log('Réponse fetch reçue:', response.status, response.ok); // Debug: Statut de la réponse

      const data = await response.json();

      if (response.ok) {
        console.log('Succès API:', data); // Debug
        Alert.alert('Succès', 'Compte créé avec succès !');
        startSuccessAnimation(); // Lance l'animation de succès
      } else {
        console.log('Erreur API:', data); // Debug
        Alert.alert('Erreur', data.message || 'Une erreur est survenue lors de l\'inscription.');
      }
    } catch (error) {
      console.error('Erreur lors de fetch:', error.message); // Debug: Erreur réseau ou autre
      Alert.alert('Erreur', 'Impossible de se connecter au serveur. Vérifiez si le backend est lancé et l\'URL.');
    }
  };

  // Fonction pour annuler (navigue vers une page précédente, ex. Accueil)
  const handleAnnuler = () => {
    navigation.goBack(); // Ou navigation.navigate('Accueil') si tu as une page d'accueil
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COULEUR_NOIR }}> {/* Fond noir pour thème sombre */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 10, // Réduit pour que le copyright soit visible sans scroll
          }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Section du titre avec animation et mot motivateur – Visible sur MOBILE et WEB */}
          <View style={{ alignItems: 'center', marginBottom: 10 }}> {/* Container pour centrage */}
            <Animated.Text
              style={{
                fontSize: fontSizeTitle,
                color: COULEUR_BLANC,
                fontWeight: 'bold',
                textAlign: 'center', // Centrage du texte
                opacity: titleAnim, // Fade-in
                transform: [
                  {
                    scale: titleAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.9, 1], // Léger scale pour bounce
                    }),
                  },
                ],
              }}
            >
              Création de compte LYSPI
            </Animated.Text>
            <Animated.Text
              style={{
                fontSize: fontSizeTitle * 0.6, // Plus petit que le titre
                color: COULEUR_ORANGE, // Couleur orange pour highlight motivant
                fontWeight: 'normal',
                textAlign: 'center', // Centrage du texte motivateur
                marginTop: 5, // Espace léger entre titre et motivateur
                opacity: motivatorAnim, // Fade-in
                transform: [
                  {
                    scale: motivatorAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.9, 1], // Léger scale pour bounce
                    }),
                  },
                ],
              }}
            >
              Transformez vos rêves en réalité avec LYSPI !
            </Animated.Text>
          </View>

          {/* Card animée (contient logo, formulaire, etc.) */}
          <Animated.View
            style={[
              styles.card,
              {
                width: cardWidth,
                maxWidth: maxCardWidth,
                padding: paddingCard,
                opacity: cardAnim, // Animation fade-in
                transform: [
                  {
                    translateY: cardAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [50, 0], // Slide du haut
                    }),
                  },
                ],
              },
              !isPortrait && { flexDirection: 'row', flexWrap: 'wrap' }, // Adapté pour paysage
              Platform.OS === 'web' && { alignSelf: 'center' }, // Centrage supplémentaire sur web
            ]}
          >
            {/* Logo avec animation (centré sur web) */}
            <Animated.View
              style={[
                styles.logoContainer,
                {
                  opacity: cardAnim,
                  transform: [{ scale: cardAnim.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }],
                },
                Platform.OS === 'web' && { alignSelf: 'center', marginHorizontal: 'auto' }, // Centrage spécifique web
              ]}
            >
              <LogoLispy />
            </Animated.View>

            {/* Champs de formulaire avec animations progressives (ajout de value et onChangeText) */}
            <View style={styles.formContainer}>
              {[
                { label: 'Nom', value: nom, onChange: setNom, anim: fieldAnims[0] },
                { label: 'Prénom', value: prenom, onChange: setPrenom, anim: fieldAnims[1] },
                { label: 'Université', value: universite, onChange: setUniversite, anim: fieldAnims[2] },
                { label: 'Mot de passe', value: motDePasse, onChange: setMotDePasse, secure: true, anim: fieldAnims[3] },
                { label: 'Email', value: email, onChange: setEmail, keyboardType: 'email-address', anim: fieldAnims[4] },
              ].map((field, index) => (
                <Animated.View
                  key={index}
                  style={{
                    opacity: field.anim, // Fade-in
                    transform: [
                      {
                        translateY: field.anim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [20, 0], // Slide léger
                        }),
                      },
                    ],
                  }}
                >
                  <TextInput
                    placeholder={field.label}
                    value={field.value}
                    onChangeText={field.onChange}
                    secureTextEntry={field.secure}
                    keyboardType={field.keyboardType}
                    style={styles.input} // Style avec bordure verte
                  />
                </Animated.View>
              ))}

              {/* Radios simples (sélection Etudiant/Diplome) */}
              <View
                style={[
                  styles.radioContainer,
                  isMobile ? { flexDirection: 'column' } : { flexDirection: 'row' },
                ]}
              >
                <TouchableOpacity
                  onPress={() => setType('Etudiant')}
                  style={[
                    styles.radio,
                    type === 'Etudiant' && { backgroundColor: COULEUR_VERT + '20' }, // Highlight vert clair
                  ]}
                >
                  <Text>Etudiant</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setType('Diplome')}
                  style={[
                    styles.radio,
                    type === 'Diplome' && { backgroundColor: COULEUR_VERT + '20' },
                  ]}
                >
                  <Text>Diplome</Text>
                </TouchableOpacity>
              </View>

              {/* Boutons avec animation scale (S'inscrire en vert, Annuler en orange) – Ajout des onPress */}
              <View
                style={[
                  styles.bouttons,
                  isMobile ? { flexDirection: 'column', gap: 8 } : { flexDirection: 'row' }, // Gap réduit
                ]}
              >
                <Animated.View style={{ transform: [{ scale: buttonScale1 }], flex: 1 }}>
                  <TouchableOpacity
                    onPressIn={() => handlePressIn(buttonScale1)}
                    onPressOut={() => handlePressOut(buttonScale1)}
                    onPress={handleInscription} // Appel API ici
                    style={[styles.button, { backgroundColor: COULEUR_VERT }]}
                  >
                    <Text style={styles.buttonText}>S'inscrire</Text>
                  </TouchableOpacity>
                </Animated.View>
                <Animated.View style={{ transform: [{ scale: buttonScale2 }], flex: 1 }}>
                  <TouchableOpacity
                    onPressIn={() => handlePressIn(buttonScale2)}
                    onPressOut={() => handlePressOut(buttonScale2)}
                    onPress={handleAnnuler} // Navigation annuler
                    style={[styles.button, { backgroundColor: COULEUR_ORANGE }]}
                  >
                    <Text style={styles.buttonText}>Annuler</Text>
                  </TouchableOpacity>
                </Animated.View>
              </View>
            </View>
          </Animated.View>

          {/* Animation de succès (affiche un message animé après succès) */}
          {showSuccess && (
            <Animated.View
              style={[
                styles.successMessage,
                {
                  opacity: successAnim,
                  transform: [
                    {
                      scale: successAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.5, 1], // Bounce scale
                      }),
                    },
                  ],
                },
              ]}
            >
              <Text style={styles.successText}>✅ Compte créé avec succès !</Text>
            </Animated.View>
          )}

          {/* Copyright (visible au premier vu, avec espaces réduits) */}
          <Text style={{ color: COULEUR_BLANC, marginTop: 10, textAlign: 'center' }}> {/* Margin réduit */}
            © KJS Groupe {new Date().getFullYear()}
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

// Styles (avec couleurs orange/bleu/vert/blanc, ombres bleues, etc.) – Ajout pour successMessage
const styles = StyleSheet.create({
  card: {
    backgroundColor: COULEUR_BLANC, // Fond blanc
    borderRadius: 20,
    shadowColor: COULEUR_BLEU, // Ombre bleue
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    alignItems: 'center',
    marginHorizontal: 20, // Réduit pour moins d'espace
    marginBottom: 10, // Réduit pour visibilité copyright
    overflow: 'hidden',
  },
  logoContainer: {
    marginVertical: 10, // Réduit pour compacité
    alignItems: 'center',
  },
  logoImage: {
    width: 100, // Taille ajustée
    height: 100,
    borderRadius: 50, // Look circulaire
    shadowColor: COULEUR_BLEU, // Ombre bleue
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  formContainer: {
    width: '100%',
    gap: 12, // Gap réduit pour moins d'espace
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: COULEUR_VERT, // Bordure verte
  },
  radioContainer: {
    marginVertical: 12, // Réduit
    gap: 12, // Réduit
    justifyContent: 'space-between',
  },
  radio: {
    padding: 10,
    borderWidth: 1,
    borderColor: COULEUR_ORANGE, // Bordure orange
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  bouttons: {
    marginBottom: 8, // Réduit
    gap: 8, // Réduit
    justifyContent: 'space-around',
  },
  button: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: COULEUR_BLANC, // Texte blanc
    fontWeight: 'bold',
  },
  successMessage: { // Nouveau style pour l'animation de succès
    position: 'absolute',
    top: '40%',
    backgroundColor: COULEUR_VERT,
    padding: 20,
    borderRadius: 10,
    shadowColor: COULEUR_BLEU,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  successText: {
    color: COULEUR_BLANC,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default Inscription;
