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
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFonts, Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';
import Header from '../components/Header';
import ProfilAccueil from '../components/ProfilAccueil';
import NousContacterAccueil from '../components/NousContacterAccueil';
import NotificationAccueil from '../components/NotificationAccueil';
import Profilperson from '../components/Profilperson';

const initialEvents = [
  {
    id: '1',
    title: 'Salon de l’emploi – Paris',
    description: 'Rencontrez des entreprises et trouvez un stage ou emploi.',
    date: '20 Septembre 2025',
    image: 'https://picsum.photos/600/300?random=1',
  },
  {
    id: '2',
    title: 'Webinaire : Créer sa startup',
    description: 'Apprenez à lancer votre startup avec des experts.',
    date: '22 Septembre 2025',
    image: 'https://picsum.photos/600/300?random=2',
  },
  {
    id: '3',
    title: 'Atelier CV & Lettre de motivation',
    description: 'Améliorez vos candidatures avec des conseils pro.',
    date: '25 Septembre 2025',
    image: 'https://picsum.photos/600/300?random=3',
  },
];

export default function Evenement() {
  const [events, setEvents] = useState(initialEvents);
  const [modalVisible, setModalVisible] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '',
    image: 'https://picsum.photos/600/300?random',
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
    console.log('Events loaded:', events.length);
  }, [fontsLoaded, width, events]);

  useEffect(() => {
    if (Platform.OS === 'web' && flatListRef.current && events.length > 0) {
      flatListRef.current.scrollToEnd({ animated: false });
      console.log('Scrolled to end on web');
    }
  }, [events]);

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
    modalWidth: isDesktop ? '40%' : isTablet ? '60%' : '90%',
    actionsSpacing: isDesktop ? 16 : 8,
  });

  const dynamicStyles = getDynamicStyles();

  const handleCreateEvent = () => {
    if (!newEvent.title || !newEvent.description || !newEvent.date) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires.');
      return;
    }
    const newId = (events.length + 1).toString();
    const event = {
      id: newId,
      ...newEvent,
    };
    setEvents([event, ...events]);
    setModalVisible(false);
    setNewEvent({ title: '', description: '', date: '', image: 'https://picsum.photos/600/300?random' });
    console.log('Nouvel événement ajouté:', event);
  };

  const renderItem = ({ item }) => (
    <View style={[styles.card, { width: dynamicStyles.cardWidth, maxWidth: dynamicStyles.maxCardWidth, alignSelf: 'center' }]}>
      <View style={[styles.headerCard, { paddingHorizontal: dynamicStyles.paddingHorizontal }]}>
        <Text style={[styles.title, { fontSize: dynamicStyles.fontSizeTitle, fontFamily: 'Poppins_700Bold' }]}>{item.title}</Text>
      </View>
      <Image
        source={{ uri: item.image }}
        style={[styles.image, { height: dynamicStyles.imageHeight }]}
        accessibilityLabel={`Image de l'événement ${item.title}`}
      />
      <View style={[styles.content, { paddingHorizontal: dynamicStyles.paddingHorizontal }]}>
        <Text style={[styles.description, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>{item.description}</Text>
        <Text style={[styles.date, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>{item.date}</Text>
      </View>
      <View style={[styles.actionsContainer, { paddingHorizontal: dynamicStyles.paddingHorizontal / 2 }]}>
        <View style={[styles.actions, { flexWrap: 'wrap' }]}>
          <TouchableOpacity
            style={[styles.actionButton, { marginRight: dynamicStyles.actionsSpacing, maxWidth: '33%' }]}
            onPress={() => console.log(`Liker: ${item.id}`)}
            accessibilityLabel={`Liker l'événement ${item.title} avec 15 likes`}
          >
            <Text style={[styles.countText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>15</Text>
            <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Like</Text>
            <Ionicons name="thumbs-up-outline" size={isDesktop ? 24 : 20} color="#0077B5" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, { marginRight: dynamicStyles.actionsSpacing, maxWidth: '33%' }]}
            onPress={() => console.log(`Commenter: ${item.id}`)}
            accessibilityLabel={`Commenter l'événement ${item.title} avec 8 commentaires`}
          >
            <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Comment</Text>
            <Text style={[styles.countText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>8</Text>
            <Ionicons name="chatbubble-outline" size={isDesktop ? 24 : 20} color="#0077B5" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, { maxWidth: '33%' }]}
            onPress={() => console.log(`Partager: ${item.id}`)}
            accessibilityLabel={`Partager l'événement ${item.title} avec 4 partages`}
          >
            <Ionicons name="share-outline" size={isDesktop ? 24 : 20} color="#0077B5" />
            <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Share</Text>
            <Text style={[styles.countText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>4</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, { marginRight: dynamicStyles.actionsSpacing, maxWidth: '33%' }]}
            onPress={() => console.log(`Participer: ${item.id}`)}
            accessibilityLabel={`Participer à l'événement ${item.title}`}
          >
            <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Participer</Text>
            <Ionicons name="checkmark-outline" size={isDesktop ? 24 : 20} color="#0077B5" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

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
            data={events}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={[styles.list, { paddingHorizontal: dynamicStyles.paddingHorizontal, paddingVertical: 10 }]}
            inverted={Platform.OS === 'web'}
            key={isDesktop ? 'desktop' : isTablet ? 'tablet' : 'mobile'}
          />
          <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
            <View style={styles.modalContainer}>
              <View style={[styles.modalContent, { width: dynamicStyles.modalWidth, alignSelf: 'center' }]}>
                <Text style={[styles.modalTitle, { fontSize: dynamicStyles.fontSizeTitle, fontFamily: 'Poppins_700Bold' }]}>Ajouter un Événement</Text>
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="Titre"
                  value={newEvent.title}
                  onChangeText={(text) => setNewEvent({ ...newEvent, title: text })}
                  accessibilityLabel="Titre de l'événement"
                />
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="Description"
                  value={newEvent.description}
                  onChangeText={(text) => setNewEvent({ ...newEvent, description: text })}
                  multiline
                  accessibilityLabel="Description de l'événement"
                />
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="Date (ex: 20 Septembre 2025)"
                  value={newEvent.date}
                  onChangeText={(text) => setNewEvent({ ...newEvent, date: text })}
                  accessibilityLabel="Date de l'événement"
                />
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="URL Image (optionnel)"
                  value={newEvent.image}
                  onChangeText={(text) => setNewEvent({ ...newEvent, image: text })}
                  accessibilityLabel="URL de l'image de l'événement"
                />
                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={[styles.publishButton, { paddingHorizontal: dynamicStyles.paddingHorizontal }]}
                    onPress={handleCreateEvent}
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
    marginBottom: 12,
  },
  image: {
    width: '100%',
    borderRadius: 8,
    resizeMode: 'cover',
  },
  content: {
    paddingVertical: 16,
  },
  title: {
    fontWeight: '700',
    color: '#181818',
  },
  description: {
    color: '#666',
    marginBottom: 8,
    lineHeight: 22,
  },
  date: {
    fontStyle: 'italic',
    color: '#555',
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