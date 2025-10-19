import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  Dimensions,
  Platform,
  SafeAreaView,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFonts, Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';
import Header from '../components/Header';
import ProfilAccueil from '../components/ProfilAccueil';
import NousContacterAccueil from '../components/NousContacterAccueil';
import NotificationAccueil from '../components/NotificationAccueil';
import Profilperson from '../components/Profilperson';

const initialMentors = [
  {
    id: '1',
    name: 'Sarah Ben Ali',
    specialty: 'Développement Web',
    description: 'Mentor spécialisée en React, Node.js et projets full-stack.',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    videoId: 'Ke90Tje7VS0',
  },
  {
    id: '2',
    name: 'Youssef El Amrani',
    specialty: 'Entrepreneuriat & Startups',
    description: 'Coach pour les jeunes entrepreneurs. Ex-CEO d’une startup tech.',
    avatar: 'https://randomuser.me/api/portraits/men/36.jpg',
    videoId: 'VO5LaEZpA4Y',
  },
  {
    id: '3',
    name: 'Nadia Kacem',
    specialty: 'Marketing Digital',
    description: 'Spécialiste en stratégie digitale et personal branding.',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    videoId: 'nT-rU1rS5Tc',
  },
];

export default function Mentorat() {
  const [mentors, setMentors] = useState(initialMentors);
  const [modalVisible, setModalVisible] = useState(false);
  const [newMentor, setNewMentor] = useState({
    name: '',
    specialty: '',
    description: '',
    avatar: 'https://randomuser.me/api/portraits/lego/1.jpg',
    videoId: '',
  });
  const flatListRef = useRef(null);
  const [width, setWidth] = useState(Dimensions.get('window').width);
  const isMobile = width < 600;
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_700Bold,
  });

  useEffect(() => {
    const updateDimensions = () => {
      setWidth(Dimensions.get('window').width);
    };
    const subscription = Dimensions.addEventListener('change', updateDimensions);
    return () => subscription?.remove();
  }, []);

  useEffect(() => {
    console.log('Fonts loaded:', fontsLoaded);
    console.log('Platform:', Platform.OS);
    console.log('Width:', width);
    console.log('Mentors loaded:', mentors.length);
  }, [fontsLoaded, width, mentors]);

  useEffect(() => {
    if (Platform.OS === 'web' && flatListRef.current && mentors.length > 0) {
      flatListRef.current.scrollToEnd({ animated: false });
      console.log('Scrolled to end on web');
    }
  }, [mentors]);

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontFamily: 'Poppins_400Regular' }}>
          Chargement des fonts... (Vérifie si @expo-google-fonts/poppins est installé)
        </Text>
      </View>
    );
  }

  const getDynamicStyles = () => ({
    fontSizeTitle: isDesktop ? 26 : isTablet ? 22 : 20,
    fontSizeText: isDesktop ? 20 : isTablet ? 18 : 14,
    paddingHorizontal: isDesktop ? 20 : isTablet ? 15 : 10,
    cardWidth: isDesktop ? '85%' : isTablet ? '85%' : '95%',
    maxCardWidth: isDesktop ? 900 : isTablet ? 700 : 500,
    imageHeight: isDesktop ? 300 : isTablet ? 250 : 200,
    avatarSize: isDesktop ? 60 : isTablet ? 50 : 40,
    modalWidth: isDesktop ? '40%' : isTablet ? '60%' : '90%',
    actionsSpacing: isDesktop ? 16 : 8,
  });

  const dynamicStyles = getDynamicStyles();

  const handleCreateMentor = () => {
    if (!newMentor.name || !newMentor.specialty || !newMentor.description || !newMentor.videoId) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires.');
      return;
    }
    const newId = (mentors.length + 1).toString();
    const mentor = {
      id: newId,
      ...newMentor,
    };
    setMentors([mentor, ...mentors]);
    setModalVisible(false);
    setNewMentor({ name: '', specialty: '', description: '', avatar: 'https://randomuser.me/api/portraits/lego/1.jpg', videoId: '' });
    console.log('Nouveau mentor ajouté:', mentor);
  };

  const renderItem = ({ item }) => {
    const thumbnailUrl = `https://img.youtube.com/vi/${item.videoId}/0.jpg`;
    const videoUrl = `https://www.youtube.com/watch?v=${item.videoId}`;

    return (
      <View style={[styles.card, { width: dynamicStyles.cardWidth, maxWidth: dynamicStyles.maxCardWidth, alignSelf: 'center' }]}>
        <View style={[styles.headerCard, { paddingHorizontal: dynamicStyles.paddingHorizontal }]}>
          <Image
            source={{ uri: item.avatar }}
            style={[styles.avatar, { width: dynamicStyles.avatarSize, height: dynamicStyles.avatarSize }]}
            accessibilityLabel={`Avatar de ${item.name}`}
          />
          <View style={styles.domaineContainer}>
            <Text style={[styles.name, { fontSize: dynamicStyles.fontSizeTitle, fontFamily: 'Poppins_700Bold' }]}>{item.name}</Text>
            <Text style={[styles.specialty, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>{item.specialty}</Text>
            <View style={styles.underline} />
          </View>
        </View>
        <Text style={[styles.description, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular', paddingHorizontal: dynamicStyles.paddingHorizontal }]}>{item.description}</Text>
        <TouchableOpacity
          onPress={() => Linking.openURL(videoUrl)}
          style={[styles.videoContainer, { marginHorizontal: dynamicStyles.paddingHorizontal }]}
          accessibilityLabel={`Voir la vidéo de ${item.name}`}
        >
          <Image source={{ uri: thumbnailUrl }} style={[styles.videoThumbnail, { height: dynamicStyles.imageHeight }]} />
          <Text style={[styles.videoText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_700Bold' }]}>▶ Voir la vidéo</Text>
        </TouchableOpacity>
        <View style={[styles.actionsContainer, { paddingHorizontal: dynamicStyles.paddingHorizontal / 2 }]}>
          <View style={[styles.actions, { flexWrap: 'wrap' }]}>
            <TouchableOpacity
              style={[styles.actionButton, { marginRight: dynamicStyles.actionsSpacing, maxWidth: '33%' }]}
              onPress={() => console.log(`Liker: ${item.id}`)}
              accessibilityLabel={`Liker le mentor ${item.name} avec 12 likes`}
            >
              <Text style={[styles.countText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>12</Text>
              <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Like</Text>
              <Ionicons name="thumbs-up-outline" size={isDesktop ? 24 : 20} color="#0077B5" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, { marginRight: dynamicStyles.actionsSpacing, maxWidth: '33%' }]}
              onPress={() => console.log(`Commenter: ${item.id}`)}
              accessibilityLabel={`Commenter le mentor ${item.name} avec 5 commentaires`}
            >
              <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Comment</Text>
              <Text style={[styles.countText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>5</Text>
              <Ionicons name="chatbubble-outline" size={isDesktop ? 24 : 20} color="#0077B5" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, { maxWidth: '33%' }]}
              onPress={() => console.log(`Partager: ${item.id}`)}
              accessibilityLabel={`Partager le mentor ${item.name} avec 3 partages`}
            >
              <Ionicons name="share-outline" size={isDesktop ? 24 : 20} color="#0077B5" />
              <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Share</Text>
              <Text style={[styles.countText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>3</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, { marginRight: dynamicStyles.actionsSpacing, maxWidth: '33%' }]}
              onPress={() => console.log(`Contacter: ${item.id}`)}
              accessibilityLabel={`Contacter ${item.name}`}
            >
              <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Contacter</Text>
              <Ionicons name="chatbubbles-outline" size={isDesktop ? 24 : 20} color="#0077B5" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, { marginRight: dynamicStyles.actionsSpacing, maxWidth: '33%' }]}
              onPress={() => console.log(`Rendez-vous: ${item.id}`)}
              accessibilityLabel={`Prendre rendez-vous avec ${item.name}`}
            >
              <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Rendez-vous</Text>
              <Ionicons name="calendar-outline" size={isDesktop ? 24 : 20} color="#0077B5" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f6f7f9', marginVertical: 10, marginHorizontal: isMobile ? 10 : 0 }}>
      <View style={{
        flex: 1,
        flexDirection: isDesktop ? 'row' : 'column',
        justifyContent: 'flex-start',
        alignItems: 'stretch',
      }}>
        {isDesktop && (
          <View style={[styles.sidebar, { width: '19%', flex: 1, flexGrow: 1, alignSelf: 'stretch', height: '100%' }]}>
            <Profilperson />
            <NotificationAccueil style={{ flex: 1, flexGrow: 1, width: '100%', height: '100%' }} />
          </View>
        )}
        <View style={{ width: isDesktop ? '60%' : undefined, flex: isDesktop ? undefined : 1 }}>
          <Header utiliserBoutonCreer={true} onCreatePress={() => setModalVisible(true)} />
          <FlatList
            ref={flatListRef}
            data={mentors}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={[styles.list, { paddingHorizontal: dynamicStyles.paddingHorizontal, paddingVertical: 10 }]}
            inverted={Platform.OS === 'web'}
            key={isDesktop ? 'desktop' : isTablet ? 'tablet' : 'mobile'}
          />
          <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
            <View style={styles.modalContainer}>
              <View style={[styles.modalContent, { width: dynamicStyles.modalWidth, alignSelf: 'center' }]}>
                <Text style={[styles.modalTitle, { fontSize: dynamicStyles.fontSizeTitle, fontFamily: 'Poppins_700Bold' }]}>Ajouter un Mentor</Text>
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="Nom"
                  value={newMentor.name}
                  onChangeText={(text) => setNewMentor({ ...newMentor, name: text })}
                  accessibilityLabel="Nom du mentor"
                />
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="Spécialité"
                  value={newMentor.specialty}
                  onChangeText={(text) => setNewMentor({ ...newMentor, specialty: text })}
                  accessibilityLabel="Spécialité du mentor"
                />
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="Description"
                  value={newMentor.description}
                  onChangeText={(text) => setNewMentor({ ...newMentor, description: text })}
                  multiline
                  accessibilityLabel="Description du mentor"
                />
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="URL Avatar (optionnel)"
                  value={newMentor.avatar}
                  onChangeText={(text) => setNewMentor({ ...newMentor, avatar: text })}
                  accessibilityLabel="URL de l'avatar"
                />
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="ID Vidéo YouTube"
                  value={newMentor.videoId}
                  onChangeText={(text) => setNewMentor({ ...newMentor, videoId: text })}
                  accessibilityLabel="ID de la vidéo YouTube"
                />
                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={[styles.publishButton, { paddingHorizontal: dynamicStyles.paddingHorizontal }]}
                    onPress={handleCreateMentor}
                  >
                    <Text style={[styles.publishText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_700Bold' }]}>Publier</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.cancelButton, { paddingHorizontal: dynamicStyles.paddingHorizontal }]}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={[styles.cancelText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Annuler</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </View>
        {isDesktop && (
          <View style={[styles.sidebar, { width: '19%', flexDirection: 'column', alignSelf: 'stretch', height: '100%' }]}>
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
}

const styles = StyleSheet.create({
  list: {
    paddingVertical: 10,
    backgroundColor: '#f6f7f9',
    flexGrow: 1,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e4e6eb',
    ...(Platform.OS === 'web' ? {
      transitionProperty: 'transform, shadowOpacity',
      transitionDuration: '200ms',
      transitionTimingFunction: 'ease-in-out',
      ':hover': {
        transform: [{ scale: 1.02 }],
        shadowOpacity: 0.2,
      },
    } : {}),
  },
  headerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  avatar: {
    borderRadius: 50,
    marginRight: 14,
    resizeMode: 'contain',
  },
  domaineContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontWeight: '700',
    color: '#181818',
  },
  specialty: {
    color: '#666',
    marginBottom: 4,
  },
  underline: {
    marginTop: 4,
    height: 3,
    width: 60,
    backgroundColor: '#0077B5',
    borderRadius: 2,
  },
  description: {
    color: '#666',
    marginBottom: 18,
    lineHeight: 22,
  },
  videoContainer: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 18,
  },
  videoThumbnail: {
    width: '100%',
    borderRadius: 8,
  },
  videoText: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.6)',
    color: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  actionsContainer: {
    borderTopWidth: 1,
    borderTopColor: '#e4e6eb',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e4e6eb',
    backgroundColor: '#f6f7f9',
    ...(Platform.OS === 'web' ? {
      transitionProperty: 'backgroundColor, transform',
      transitionDuration: '200ms',
      transitionTimingFunction: 'ease-in-out',
      ':hover': {
        backgroundColor: '#e4e6eb',
        transform: [{ scale: 1.05 }],
      },
    } : {}),
  },
  actionText: {
    marginHorizontal: 4,
    color: '#0077B5',
    fontWeight: '500',
  },
  countText: {
    color: '#666',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: '#e4e6eb',
  },
  modalTitle: {
    fontWeight: '700',
    color: '#181818',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e4e6eb',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#f6f7f9',
    color: '#333',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  publishButton: {
    backgroundColor: '#0077B5',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 10,
    ...(Platform.OS === 'web' ? {
      transitionProperty: 'backgroundColor, transform',
      transitionDuration: '200ms',
      transitionTimingFunction: 'ease-in-out',
      ':hover': {
        backgroundColor: '#005f8a',
        transform: [{ scale: 1.05 }],
      },
    } : {}),
  },
  publishText: {
    color: '#fff',
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: '#f6f7f9',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e4e6eb',
    ...(Platform.OS === 'web' ? {
      transitionProperty: 'backgroundColor, transform',
      transitionDuration: '200ms',
      transitionTimingFunction: 'ease-in-out',
      ':hover': {
        backgroundColor: '#e4e6eb',
        transform: [{ scale: 1.05 }],
      },
    } : {}),
  },
  cancelText: {
    color: '#666',
    fontWeight: '600',
  },
  sidebar: {
    backgroundColor: '#f6f7f9',
    borderColor: '#e4e6eb',
    borderWidth: 1,
  },
});