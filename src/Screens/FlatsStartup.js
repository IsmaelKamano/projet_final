import React, { useState, useEffect } from 'react';  // Import de React et hooks pour gérer l'état et les effets (ex. resize)
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Linking,
  Dimensions,
  Platform,
  TextInput,  // AJOUT : Pour l'input commentaire
} from 'react-native';  // Imports de base React Native pour UI, navigation, etc.
import { Card } from 'react-native-paper';  // Composant Card pour les posts style LinkedIn
import { FontAwesome } from '@expo/vector-icons';  // Icônes pour PDF, like, comment, join, et flèche commentaire
import { useNavigation } from '@react-navigation/native';  // Hook pour navigation entre écrans
import images from '../assets/index';  // Import des images statiques
import Header from '../components/Header';  // Header contenant probablement la barre de recherche (maintenu seulement ici, au milieu)

// AJOUT : Fonts custom pour textes jolis
import { useFonts } from 'expo-font';
import { Roboto_400Regular, Roboto_700Bold } from '@expo-google-fonts/roboto';

// Imports des NOUVEAUX composants pour les sidebars (versions "Accueil" adaptées)
import ProfilAccueil from '../components/ProfilAccueil';  // Remplace Profils
import NousContacterAccueil from '../components/NousContacterAccueil';  // Remplace NousContacter
import NotificationAccueil from '../components/NotificationAccueil';  // Remplace Notification

// NOUVEAU : Import du profil connecté
import Profilperson from '../components/Profilperson';  // Profil de la personne connectée

// Données statiques pour la FlatList (exemples de startups, avec likes/comments pour style LinkedIn)
const staticStartups = [
  {
    id: 1,
    nom: 'GreenTech Solutions',
    fichier_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    imageProfil: images.profilHomme,
    imageStartup: images.ginhoSong,
    description: "Innovations écologiques pour un avenir durable.",
    site_web: 'https://greentech.com',
    date_creation: '2023-01-15',
    problematique: "Réduire les émissions de CO2 dans les villes.",
    solution: "Développement de capteurs et d'applications pour monitorer la pollution.",
    fonctionLike: () => alert('Liked GreenTech'),
    likeCount: 12,
    commentCount: 5,
  },
  {
    id: 2,
    nom: 'HealthPlus',
    fichier_url: images.ginhoSong,
    imageProfil: images.profilFemme,
    imageStartup: images.profilFemme,
    description: "Plateforme de santé connectée pour tous.",
    site_web: 'https://healthplus.io',
    date_creation: '2022-05-10',
    problematique: "Manque d’accès aux services de santé personnalisés.",
    solution: "Application mobile pour suivi médical et conseils personnalisés.",
    fonctionLike: () => alert('Liked HealthPlus'),
    likeCount: 8,
    commentCount: 2,
  },
];

const FlatsStartup = () => {
  // Hook de navigation pour passer à d'autres écrans (ex. détails startup)
  const navigation = useNavigation();

  // État pour la largeur d'écran (pour responsive dynamique)
  const [width, setWidth] = useState(Dimensions.get('window').width);

  // AJOUT : État pour les commentaires (un par startup, pour simuler)
  const [comments, setComments] = useState({});

  // AJOUT : État pour afficher/masquer la section commentaire par startup
  const [showComments, setShowComments] = useState({});

  // Effet pour écouter les changements de dimensions (resize sur web/desktop)
  useEffect(() => {
    const updateDimensions = () => {
      setWidth(Dimensions.get('window').width);  // Met à jour la largeur sur resize
    };
    const subscription = Dimensions.addEventListener('change', updateDimensions);
    return () => subscription?.remove();  // Nettoyage de l'écouteur
  }, []);

  // AJOUT : Chargement des fonts custom
  const [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_700Bold,
  });

  if (!fontsLoaded) {
    return <Text>Chargement des fonts...</Text>;  // Écran de chargement simple
  }

  // Définition des breakpoints responsive (mobile/tablette/desktop)
  const isMobile = width < 600;
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;

  // Fonction pour calculer les styles dynamiques basés sur la taille d'écran
  const getDynamicStyles = () => ({
    cardWidth: isDesktop ? '80%' : isTablet ? '80%' : '90%',  // Largeur des cards (80% sur desktop pour remplir bien le milieu à 60%)
    fontSizeTitle: isDesktop ? 20 : isTablet ? 18 : 16,
    padding: isDesktop ? 20 : isTablet ? 15 : 10,
    logoSize: isDesktop ? 60 : isTablet ? 50 : 40,
    actionsSpacing: isDesktop ? 40 : 20,
    commentInputWidth: isDesktop ? '90%' : '80%',  // AJOUT : Largeur input commentaire
  });

  const dynamicStyles = getDynamicStyles();

  // AJOUT : Fonction pour toggle l'affichage de la section commentaire
  const toggleCommentSection = (startupId) => {
    setShowComments((prev) => ({
      ...prev,
      [startupId]: !prev[startupId],  // Toggle true/false
    }));
  };

  // AJOUT : Fonction pour envoyer un commentaire (simulé)
  const handleSendComment = (startupId) => {
    const comment = comments[startupId] || '';
    if (comment) {
      alert(`Commentaire envoyé pour startup ${startupId}: ${comment}`);
      setComments({ ...comments, [startupId]: '' });  // Reset input
      // Option : Ferme la section après envoi ? Décommente si tu veux :
      // toggleCommentSection(startupId);
    }
  };

  // Fonction de rendu pour chaque item de la FlatList (post startup style LinkedIn)
  const renderItem = ({ item }) => {
    const isPdf =
      typeof item.fichier_url === 'string' &&
      item.fichier_url.toLowerCase().endsWith('.pdf');

    return (
      <Card
        style={[
          styles.card,
          {
            width: dynamicStyles.cardWidth,
            alignSelf: 'center',  // Centre la card
          },
          Platform.OS === 'web' ? styles.cardHover : null,  // Effet hover sur web
        ]}
      >
        {/* Clique sur la card pour détails (inchangé) */}
        <TouchableOpacity
          onPress={() => navigation.navigate('StartupDetails', { startup: item })}
          activeOpacity={0.7}
        >
          {/* Header avec logo et nom */}
          <View style={styles.header}>
            <Image
              source={
                typeof item.imageProfil === 'number'
                  ? item.imageProfil
                  : { uri: item.imageProfil }
              }
              style={[
                styles.logo,
                { width: dynamicStyles.logoSize, height: dynamicStyles.logoSize },
              ]}
              resizeMode="contain"
            />
            <View style={styles.headerText}>
              <Text style={[styles.title, { fontSize: dynamicStyles.fontSizeTitle }]}>{item.nom}</Text>
              <Text style={styles.company}>{item.description}</Text>
            </View>
          </View>

          {/* Contenu principal : PDF ou image */}
          {item.fichier_url && isPdf ? (
            <View style={[
              styles.pdfContainer,
              { padding: dynamicStyles.padding },
            ]}>
              <FontAwesome name="file-pdf-o" size={isDesktop ? 50 : 40} color="#d32f2f" />  {/* Ancienne icône PDF rouge */}
              <TouchableOpacity onPress={() => Linking.openURL(item.fichier_url)}>
                <Text style={styles.pdfText}>Ouvrir le document PDF</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <Card.Cover
              source={
                typeof item.fichier_url === 'number'
                  ? item.fichier_url
                  : { uri: item.fichier_url }
              }
              style={{ marginBottom: 10, borderRadius: 8, height: isDesktop ? 300 : 200 }}  // Hauteur responsive
            />
          )}

          {/* Section des infos (date, problématique, solution, site web) */}
          <View style={[
            styles.infoSection,
            { padding: dynamicStyles.padding },
          ]}>
            <Text style={styles.infoText}>
              <Text style={styles.label}>Créée le :</Text> {item.date_creation}
            </Text>
            <Text style={styles.infoText}>
              <Text style={styles.label}>Problématique :</Text> {item.problematique}
            </Text>
            <Text style={styles.infoText}>
              <Text style={styles.label}>Solution :</Text> {item.solution}
            </Text>
            <Text style={styles.infoText}>
              <Text style={styles.label}>Site web :</Text>{' '}
              <Text
                style={styles.link}
                onPress={() => item.site_web && Linking.openURL(item.site_web)}
              >
                {item.site_web}
              </Text>
            </Text>
          </View>
        </TouchableOpacity>

        {/* Actions (like, comment, join) style LinkedIn – étendues sur web */}
        <View style={[
          styles.actions,
          { padding: dynamicStyles.padding / 2 },
          isDesktop ? { justifyContent: 'space-between' } : null,  // Étend sur toute la largeur sur desktop
        ]}>
          <TouchableOpacity 
            style={[styles.actionButton, isDesktop ? { flex: 1 } : null, Platform.OS === 'web' ? styles.actionHover : null]} 
            onPress={item.fonctionLike}
          >
            <FontAwesome name="thumbs-up" size={isDesktop ? 24 : 20} color="#0077B5" />  {/* Ancienne icône like */}
            <Text style={styles.actionText}>Like ({item.likeCount})</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionButton, isDesktop ? { flex: 1 } : null, Platform.OS === 'web' ? styles.actionHover : null]} 
            onPress={() => toggleCommentSection(item.id)}  // AJOUT : Toggle sur clic (remplace fonctionComment)
          >
            <FontAwesome name="comment" size={isDesktop ? 24 : 20} color="#0077B5" />  {/* Ancienne icône comment */}
            <Text style={styles.actionText}>Comment ({item.commentCount})</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionButton, isDesktop ? { flex: 1 } : null, Platform.OS === 'web' ? styles.actionHover : null]} 
            onPress={() => navigation.navigate('Join', { startupId: item.id })}
          >
            <FontAwesome name="handshake-o" size={isDesktop ? 24 : 20} color="#0077B5" />  {/* Ancienne icône join */}
            <Text style={styles.actionText}>Join</Text>
          </TouchableOpacity>
        </View>

        {/* AJOUT : Section Commentaire (affichée seulement si showComments[item.id] est true) */}
        {showComments[item.id] && (
          <View style={styles.commentSection}>
            <View style={[styles.commentInputContainer, { width: dynamicStyles.commentInputWidth }]}>
              <TextInput
                style={styles.commentInput}
                placeholder="Écrivez un commentaire..."
                value={comments[item.id] || ''}
                onChangeText={(text) => setComments({ ...comments, [item.id]: text })}
              />
              <TouchableOpacity 
                style={styles.sendButton}
                onPress={() => handleSendComment(item.id)}
              >
                <FontAwesome name="arrow-right" size={16} color="#0077B5" />  {/* Petite flèche pour envoyer */}
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Card>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, marginVertical: 30, backgroundColor: '#f0f2f5' }}>  {/* Conteneur principal avec fond style LinkedIn */}

      {/* Layout Responsive : Row sur desktop (sidebars + milieu), Column sur mobile */}
      <View style={{
        flex: 1,
        flexDirection: isDesktop ? 'row' : 'column',  // Row pour desktop avec sidebars, column pour mobile
        justifyContent: 'flex-start',  // Colle les sections sans espace entre elles
        alignItems: 'stretch',  // Étire en hauteur pour remplir tout
        margin: 0,  // Zéro margin global pour éliminer espaces
        padding: 0,  // Zéro padding global
      }}>
        {/* Sidebar Gauche : Profilperson (haut) + NotificationAccueil (bas, remplit le reste) - Seulement sur desktop */}
        {isDesktop && (
          <View style={[
            styles.sidebar, 
            { 
              width: '19%',  // Largeur fixe
              flex: 1,  // Prend l'espace disponible
              flexGrow: 1,  // Grandit pour remplir toute la hauteur
              margin: 0, 
              padding: 0, 
              alignSelf: 'stretch', 
              height: '100%', 
              overflow: 'hidden'  // Empêche les débordements et force le remplissage
            }
          ]}>  
            {/* Nouveau : Profil connecté en haut (hauteur fixe pour ne pas étirer) */}
            <Profilperson />
            {/* Notification en bas, remplit l'espace */}
            <NotificationAccueil style={{ flex: 1, flexGrow: 1, width: '100%', height: '100%', margin: 0, padding: 0, overflow: 'hidden' }} />  
          </View>
        )}

        {/* Milieu : Header (avec barre de recherche maintenue) + Bouton Créer + FlatList */}
        {/* Le Header est placé ici pour que la barre de recherche prenne uniquement la dimension de la FlatList */}
        <View style={{ width: isDesktop ? '60%' : undefined, flex: isDesktop ? undefined : 1, margin: 0, padding: 0 }}>  {/* Largeur 60% sur desktop, margin:0 et padding:0 pour coller aux sidebars */}
          {/* Header maintenu ici : seulement la barre de recherche (pas dans Notification) */}
          <Header utiliserBoutonCreer={false} />

          {/* Bouton "Créer" (inchangé, mais maintenant dans le milieu pour cohérence) */}
          <View style={[
            styles.createButtonContainer,
            { paddingHorizontal: isDesktop ? 30 : 15 },
          ]}>
            <TouchableOpacity
              style={styles.createButton}
              onPress={() => navigation.navigate('CreationStartup')}
            >
              <FontAwesome name="plus" size={16} color="#fff" style={{ marginRight: 8 }} />  {/* Icône plus pour bouton créer */}
              <Text style={styles.createText}>Créer une startup</Text>
            </TouchableOpacity>
          </View>

          {/* FlatList principale (feed des startups) */}
          <FlatList
            data={staticStartups}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ paddingBottom: 20 }}  // Padding bas pour scroll
            numColumns={isMobile ? 1 : 1}  // Une colonne unique comme LinkedIn
            key={isDesktop ? 'desktop' : isTablet ? 'tablet' : 'mobile'}  // Key pour forcer re-render sur changement de layout
            style={{ flex: 1 }}  // Prend tout l'espace central
          />
        </View>

        {/* Sidebar Droite : Divisée en Haut (ProfilAccueil) + Bas (NousContacterAccueil) - Seulement sur desktop */}
        {isDesktop && (
          <View style={[styles.sidebar, { width: '19%', flexDirection: 'column', margin: 0, padding: 0, alignSelf: 'stretch', height: '100%' }]}>  {/* Largeur 19%, margin:0 et padding:0, stretch pour toute la hauteur */}
            {/* Haut : ProfilAccueil (60% de la hauteur) */}
            <View style={{ flex: 0.6 }}>
              <ProfilAccueil />  {/* Appel au nouveau composant */}
            </View>
            {/* Bas : NousContacterAccueil (40% de la hauteur) */}
            <View style={{ flex: 0.4 }}>
              <NousContacterAccueil />  {/* Appel au nouveau composant */}
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

// Styles de base (inspirés LinkedIn, avec ajouts responsive et fonts)
const styles = StyleSheet.create({
  card: {
    margin: 5,  // Réduit à 5 pour moins d'espace entre cards et bords
    padding: 16,  // Padding généreux pour posts
    borderRadius: 8,
    backgroundColor: '#fff',
    elevation: 1,  // Ombre subtile
    borderWidth: 1,
    borderColor: '#e4e6eb',  // Bordure grise
  },
  cardHover: {
    ':hover': {
      elevation: 3,
      backgroundColor: '#f6f7f9',  // Effet hover sur web
    },
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,  // Header du post
  },
  logo: {
    borderRadius: 50,  // Logo rond style LinkedIn
    marginRight: 12,
  },
  headerText: {
    flex: 1,  // Prend l'espace restant
  },
  title: {
    fontWeight: '600',
    color: '#181818',  // Titre en semi-gras
    fontFamily: 'Roboto_700Bold',  // AJOUT : Font bold pour jolis textes
  },
  company: {
    fontSize: 14,
    color: '#666',  // Description grise
    fontFamily: 'Roboto_400Regular',  // AJOUT : Font regular
  },
  infoSection: {
    marginVertical: 12,  // Section infos
  },
  infoText: {
    fontSize: 14,
    marginBottom: 8,
    color: '#333',  // Texte infos
    fontFamily: 'Roboto_400Regular',  // AJOUT : Font regular
  },
  label: {
    fontWeight: '600',  // Labels en gras
    fontFamily: 'Roboto_700Bold',  // AJOUT : Font bold
  },
  link: {
    color: '#0077B5',
    textDecorationLine: 'underline',  // Lien bleu cliquable
    fontFamily: 'Roboto_400Regular',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-start',  // Actions alignées à gauche par défaut
    borderTopWidth: 1,
    borderTopColor: '#e4e6eb',
    paddingTop: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,  // Espacement boutons
  },
  actionHover: {
    ':hover': {
      opacity: 0.8,  // Effet hover sur web pour boutons
    },
  },
  pdfContainer: {
    alignItems: 'center',
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: '#e4e6eb',
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#f6f7f9',
  },
  pdfText: {
    marginTop: 8,
    color: '#d32f2f',
    fontWeight: '600',
    fontSize: 16,
    textDecorationLine: 'underline',
    fontFamily: 'Roboto_700Bold',  // AJOUT : Font bold
  },
  sidebar: {
    backgroundColor: '#f6f7f9',
    borderColor: '#e4e6eb',
    borderWidth: 1,
  },
  createButtonContainer: {
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  createButton: {
    backgroundColor: '#0077B5',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  createText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 8,
    fontFamily: 'Roboto_700Bold',  // AJOUT : Font bold
  },
  actionText: {
    marginLeft: 5,
    color: '#0077B5',
    fontFamily: 'Roboto_400Regular',  // AJOUT : Font regular
  },
  // AJOUT : Styles pour la section commentaire (cercle + flèche)
  commentSection: {
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#e4e6eb',
    marginTop: 10,
    alignItems: 'center',  // Centre l'input
  },
  commentInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f6f7f9',
    borderRadius: 50,  // Cercle rond
    paddingHorizontal: 15,
    marginBottom: 10,
    elevation: 1,  // Ombre subtile pour joli effet
    alignSelf: 'center',
  },
  commentInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    fontFamily: 'Roboto_400Regular',  // Font regular pour input
  },
  sendButton: {
    padding: 10,
    backgroundColor: '#e4e6eb',
    borderRadius: 50,  // Rond pour la flèche
    marginLeft: 10,
  },
});

export default FlatsStartup;
