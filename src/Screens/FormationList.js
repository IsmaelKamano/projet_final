import React, { useState, useEffect, useRef } from 'react';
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
  TextInput,
  ScrollView,
} from 'react-native';
import { Card } from 'react-native-paper';
import { FontAwesome } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';
import Header from '../components/Header';

// Imports des composants pour sidebars (assure-toi qu'ils existent !)
import ProfilAccueil from '../components/ProfilAccueil';
import NousContacterAccueil from '../components/NousContacterAccueil';
import NotificationAccueil from '../components/NotificationAccueil';
import Profilperson from '../components/Profilperson';

// Fonctions pour détecter image/PDF
const isImage = (url) => {
  if (!url) return false;
  if (typeof url === 'string') {
    return /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(url) ||
      url.includes('unsplash.com') ||
      url.includes('images.');
  }
  return true;  // Assume image locale
};

const isPDF = (url) => {
  if (!url || typeof url !== 'string') return false;
  return /\.pdf$/i.test(url) || url.toLowerCase().includes('.pdf');
};

// Données statiques (adaptées avec comments fictifs)
const staticFormations = [
  {
    id: 1,
    titre: 'Formation React Native',
    fichier: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    entreprise: {
      nom_entreprise: 'CodeFactory',
      secteur_geographique_nom: 'Paris, France',
      logo_url: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg', // Exemple, remplace par images.profilFemme si local
      domaine_intervention: 'Développement mobile',
      type_entreprise_nom: 'Startup',
      site_web: 'https://codefactory.io',
    },
    description: "Apprenez à développer des applications mobiles avec React Native.",
    localisation: 'En ligne',
    date_debut: '01/10/2025',
    date_fin: '01/12/2025',
    prerequis: 'Connaissance de base en JavaScript',
    email_contact: 'formation@codefactory.io',
    likeCount: 12,
    comments: [
      { id: 'c1', author: 'User1', text: 'Excellente formation !' },
      { id: 'c2', author: 'User2', text: 'Très pratique.' },
    ],
  },
  {
    id: 2,
    titre: 'UI/UX Design Fundamentals',
    fichier: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    entreprise: {
      nom_entreprise: 'Designify',
      secteur_geographique_nom: 'Lyon, France',
      logo_url: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg', // Exemple, remplace par images.profilHomme si local
      domaine_intervention: 'Design numérique',
      type_entreprise_nom: 'Agence',
      site_web: 'https://designify.fr',
    },
    description: "Maîtrisez les bases du design d’interface et de l’expérience utilisateur.",
    localisation: 'Lyon',
    date_debut: '10/10/2025',
    date_fin: '10/12/2025',
    prerequis: 'Aucun',
    email_contact: 'contact@designify.fr',
    likeCount: 8,
    comments: [
      { id: 'c1', author: 'User3', text: 'Idéal pour débutants.' },
    ],
  },
];

const FormationList = () => {
  const flatListRef = useRef(null);
  const [width, setWidth] = useState(Dimensions.get('window').width);
  const [newComments, setNewComments] = useState({});
  const [showComments, setShowComments] = useState({});
  const [allComments, setAllComments] = useState(
    staticFormations.reduce((acc, formation) => {
      acc[formation.id] = formation.comments || [];
      return acc;
    }, {})
  );

  useEffect(() => {
    const updateDimensions = () => {
      setWidth(Dimensions.get('window').width);
    };
    const subscription = Dimensions.addEventListener('change', updateDimensions);
    return () => subscription?.remove();
  }, []);

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_700Bold,
  });

  // Log pour debug
  useEffect(() => {
    console.log('Fonts loaded:', fontsLoaded);
    console.log('Platform:', Platform.OS);
    console.log('Width:', width);
  }, [fontsLoaded, width]);

  // Scroll initial sur web
  useEffect(() => {
    if (Platform.OS === 'web' && flatListRef.current) {
      flatListRef.current.scrollToEnd({ animated: false });
      console.log('Scrolled to end on web');
    }
  }, []);

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Chargement des fonts... (Vérifie si @expo-google-fonts/poppins est installé)</Text>
      </View>
    );
  }

  const isMobile = width < 600;
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;

  const getDynamicStyles = () => ({
    cardWidth: isDesktop ? '80%' : isTablet ? '80%' : '90%',
    fontSizeTitle: isDesktop ? 26 : isTablet ? 22 : 20, // Augmenté
    fontSizeText: isDesktop ? 20 : isTablet ? 18 : 16, // Augmenté
    padding: isDesktop ? 20 : isTablet ? 15 : 10,
    logoSize: isDesktop ? 60 : isTablet ? 50 : 40,
    actionsSpacing: isDesktop ? 40 : 20,
    commentInputWidth: isDesktop ? '90%' : '80%',
  });

  const dynamicStyles = getDynamicStyles();

  const toggleCommentSection = (id) => {
    setShowComments((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSendComment = (id) => {
    const commentText = newComments[id] || '';
    if (commentText) {
      const newComment = { id: `c${Date.now()}`, author: 'Moi', text: commentText };
      setAllComments((prev) => ({
        ...prev,
        [id]: [...(prev[id] || []), newComment],
      }));
      alert(`Commentaire ajouté pour formation ${id}: ${commentText}`);
      setNewComments({ ...newComments, [id]: '' });
    }
  };

  const renderItem = ({ item }) => {
    const pdfMode = isPDF(item.fichier);
    const imageMode = isImage(item.fichier);
    const commentsList = allComments[item.id] || [];

    return (
      <Card
        style={[
          styles.card,
          {
            width: dynamicStyles.cardWidth,
            alignSelf: 'center',
          },
          Platform.OS === 'web' ? styles.cardHover : null,
        ]}
      >
        <TouchableOpacity
          onPress={() => Linking.openURL('https://example.com/formation/' + item.id)}
          activeOpacity={0.7}
        >
          <View style={styles.header}>
            <Image
              source={typeof item.entreprise.logo_url === 'string' ? { uri: item.entreprise.logo_url } : item.entreprise.logo_url}
              style={[
                styles.logo,
                { width: dynamicStyles.logoSize, height: dynamicStyles.logoSize },
              ]}
              resizeMode="contain"
            />
            <View style={styles.headerText}>
              <Text style={[styles.title, { fontSize: dynamicStyles.fontSizeTitle }]}>{item.entreprise.nom_entreprise}</Text>
              <Text style={[styles.location, { fontSize: dynamicStyles.fontSizeText - 2 }]}>{item.entreprise.secteur_geographique_nom}</Text>
              <Text style={[styles.company, { fontSize: dynamicStyles.fontSizeText }]}>{item.titre}</Text>
            </View>
          </View>

          {item.fichier && pdfMode ? (
            <View style={[
              styles.pdfContainer,
              { padding: dynamicStyles.padding },
            ]}>
              <FontAwesome name="file-pdf-o" size={isDesktop ? 50 : 40} color="#d32f2f" />
              <TouchableOpacity onPress={() => Linking.openURL(item.fichier).catch(err => console.error('Erreur URL:', err))}>
                <Text style={[styles.pdfText, { fontSize: dynamicStyles.fontSizeText + 2 }]}>Ouvrir le document PDF</Text>
              </TouchableOpacity>
            </View>
          ) : imageMode ? (
            <Card.Cover
              source={typeof item.fichier === 'string' ? { uri: item.fichier } : item.fichier}
              style={{ marginBottom: 10, borderRadius: 8, height: isDesktop ? 300 : 200 }}
            />
          ) : null}

          <Text style={[styles.descriptionText, { fontSize: dynamicStyles.fontSizeText }]}>{item.description}</Text>

          <View style={[
            styles.infoSection,
            { padding: dynamicStyles.padding },
          ]}>
            <Text style={[styles.infoText, { fontSize: dynamicStyles.fontSizeText }]}>
              <Text style={styles.label}>Début :</Text> {item.date_debut}
            </Text>
            <Text style={[styles.infoText, { fontSize: dynamicStyles.fontSizeText }]}>
              <Text style={styles.label}>Fin :</Text> {item.date_fin}
            </Text>
            <Text style={[styles.infoText, { fontSize: dynamicStyles.fontSizeText }]}>
              <Text style={styles.label}>Pré-requis :</Text> {item.prerequis}
            </Text>
            <Text style={[styles.infoText, { fontSize: dynamicStyles.fontSizeText }]}>
              <Text style={styles.label}>Contact :</Text> {item.email_contact}
            </Text>
          </View>
        </TouchableOpacity>

        <View style={[
          styles.actions,
          { padding: dynamicStyles.padding / 2 },
          isDesktop ? { justifyContent: 'space-between' } : null,
        ]}>
          <TouchableOpacity 
            style={[styles.actionButton, isDesktop ? { flex: 1 } : null, Platform.OS === 'web' ? styles.actionHover : null]} 
            onPress={() => alert('Like!')}
          >
            <FontAwesome name="heart" size={isDesktop ? 24 : 20} color="#0077B5" />
            <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText }]}>Like ({item.likeCount || 0})</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionButton, isDesktop ? { flex: 1 } : null, Platform.OS === 'web' ? styles.actionHover : null]} 
            onPress={() => toggleCommentSection(item.id)}
          >
            <FontAwesome name="comment" size={isDesktop ? 24 : 20} color="#0077B5" />
            <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText }]}>Commenter ({commentsList.length})</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionButton, isDesktop ? { flex: 1 } : null, Platform.OS === 'web' ? styles.actionHover : null]} 
            onPress={() => alert('Inscrit à ' + item.titre)}
          >
            <FontAwesome name="envelope" size={isDesktop ? 24 : 20} color="#0077B5" />
            <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText }]}>S’inscrire</Text>
          </TouchableOpacity>
        </View>

        {showComments[item.id] && (
          <View style={styles.commentSection}>
            <ScrollView style={{ maxHeight: 150, marginBottom: 10 }}>
              {commentsList.map((comment) => (
                <View key={comment.id} style={styles.commentItem}>
                  <Text style={[styles.commentAuthor, { fontSize: dynamicStyles.fontSizeText - 2 }]}>{comment.author}:</Text>
                  <Text style={[styles.commentText, { fontSize: dynamicStyles.fontSizeText - 2 }]}>{comment.text}</Text>
                </View>
              ))}
            </ScrollView>

            <View style={[styles.commentInputContainer, { width: dynamicStyles.commentInputWidth }]}>
              <TextInput
                style={[styles.commentInput, { fontSize: dynamicStyles.fontSizeText }]}
                placeholder="Écrivez un commentaire..."
                value={newComments[item.id] || ''}
                onChangeText={(text) => setNewComments({ ...newComments, [item.id]: text })}
              />
              <TouchableOpacity 
                style={styles.sendButton}
                onPress={() => handleSendComment(item.id)}
              >
                <FontAwesome name="arrow-right" size={18} color="#0077B5" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Card>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, marginVertical: 30, backgroundColor: '#f0f2f5' }}>
      <View style={{
        flex: 1,
        flexDirection: isDesktop ? 'row' : 'column',
        justifyContent: 'flex-start',
        alignItems: 'stretch',
        margin: 0,
        padding: 0,
      }}>
        {isDesktop && (
          <View style={[
            styles.sidebar, 
            { 
              width: '19%',
              flex: 1,
              flexGrow: 1,
              margin: 0, 
              padding: 0, 
              alignSelf: 'stretch', 
              height: '100%', 
              overflow: 'hidden'
            }
          ]}>
            <Profilperson />
            <NotificationAccueil style={{ flex: 1, flexGrow: 1, width: '100%', height: '100%', margin: 0, padding: 0, overflow: 'hidden' }} />
          </View>
        )}

        <View style={{ width: isDesktop ? '60%' : undefined, flex: isDesktop ? undefined : 1, margin: 0, padding: 0 }}>
          <Header utiliserBoutonCreer={false} />

          <View style={[
            styles.createButtonContainer,
            { paddingHorizontal: isDesktop ? 30 : 15 },
          ]}>
            <TouchableOpacity
              style={styles.createButton}
              onPress={() => Linking.openURL('https://example.com/creer-formation')}
            >
              <FontAwesome name="plus" size={18} color="#fff" style={{ marginRight: 8 }} />
              <Text style={[styles.createText, { fontSize: dynamicStyles.fontSizeText + 2 }]}>Créer une formation</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            ref={flatListRef}
            data={staticFormations}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ paddingBottom: 20 }}
            numColumns={isMobile ? 1 : 1}
            key={isDesktop ? 'desktop' : isTablet ? 'tablet' : 'mobile'}
            inverted={Platform.OS === 'web'}
            style={{ flex: 1 }}
          />
        </View>

        {isDesktop && (
          <View style={[styles.sidebar, { width: '19%', flexDirection: 'column', margin: 0, padding: 0, alignSelf: 'stretch', height: '100%' }]}>
            <View style={{ flex: 0.6 }}>
              <ProfilAccueil />
            </View>
            <View style={{ flex: 0.4 }}>
              <NousContacterAccueil />
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 5,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#fff',
    elevation: 1,
    borderWidth: 1,
    borderColor: '#e4e6eb',
  },
  cardHover: {
    ':hover': {
      elevation: 3,
      backgroundColor: '#f6f7f9',
    },
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  logo: {
    borderRadius: 50,
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontWeight: '600',
    color: '#181818',
    fontFamily: 'Poppins_700Bold',
  },
  company: {
    color: '#666',
    fontFamily: 'Poppins_400Regular',
  },
  location: {
    color: '#666',
    fontFamily: 'Poppins_400Regular',
  },
  infoSection: {
    marginVertical: 12,
  },
  infoText: {
    color: '#333',
    fontFamily: 'Poppins_400Regular',
  },
  descriptionText: {
    color: '#333',
    fontFamily: 'Poppins_400Regular',
    marginBottom: 12,
    lineHeight: 20,
  },
  label: {
    fontWeight: '600',
    fontFamily: 'Poppins_700Bold',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    borderTopWidth: 1,
    borderTopColor: '#e4e6eb',
    paddingTop: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  actionHover: {
    ':hover': {
      opacity: 0.8,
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
    textDecorationLine: 'underline',
    fontFamily: 'Poppins_700Bold',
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
    fontFamily: 'Poppins_700Bold',
  },
  actionText: {
    marginLeft: 5,
    color: '#0077B5',
    fontFamily: 'Poppins_400Regular',
  },
  commentSection: {
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#e4e6eb',
    marginTop: 10,
    alignItems: 'center',
  },
  commentItem: {
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e4e6eb',
  },
  commentAuthor: {
    fontFamily: 'Poppins_700Bold',
    color: '#0077B5',
  },
  commentText: {
    fontFamily: 'Poppins_400Regular',
    color: '#333',
  },
  commentInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f6f7f9',
    borderRadius: 50,
    paddingHorizontal: 15,
    marginBottom: 10,
    elevation: 1,
    alignSelf: 'center',
  },
  commentInput: {
    flex: 1,
    color: '#333',
    fontFamily: 'Poppins_400Regular',
  },
  sendButton: {
    padding: 10,
    backgroundColor: '#e4e6eb',
    borderRadius: 50,
    marginLeft: 10,
  },
});

export default FormationList;
