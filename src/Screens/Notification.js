import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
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

const initialNotifications = [
  {
    id: '1',
    type: 'emploi',
    title: 'Nouvelle offre d\'emploi',
    message: 'Poste de Développeur Full Stack chez KJS.Group disponible.',
    date: '25 Septembre 2025',
    icon: 'briefcase-outline',
  },
  {
    id: '2',
    type: 'stage',
    title: 'Stage en cybersécurité',
    message: 'Un stage de 6 mois en cybersécurité est ouvert.',
    date: '24 Septembre 2025',
    icon: 'school-outline',
  },
  {
    id: '3',
    type: 'evenement',
    title: 'Événement à venir',
    message: 'Participez au salon de la tech à Paris.',
    date: '23 Septembre 2025',
    icon: 'calendar-outline',
  },
  {
    id: '4',
    type: 'succes',
    title: 'Félicitations !',
    message: 'Vous avez réussi votre certification React Native.',
    date: '22 Septembre 2025',
    icon: 'checkmark-circle-outline',
  },
  {
    id: '5',
    type: 'orientation',
    title: 'Orientation conseillée',
    message: 'Pensez à explorer les métiers de l’IA.',
    date: '21 Septembre 2025',
    icon: 'compass-outline',
  },
];

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [modalVisible, setModalVisible] = useState(false);
  const [newNotification, setNewNotification] = useState({
    title: '',
    message: '',
    date: '',
    type: 'emploi',
    icon: 'briefcase-outline',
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
    console.log('Notifications loaded:', notifications.length);
  }, [fontsLoaded, width, notifications]);

  useEffect(() => {
    if (Platform.OS === 'web' && flatListRef.current && notifications.length > 0) {
      flatListRef.current.scrollToEnd({ animated: false });
      console.log('Scrolled to end on web');
    }
  }, [notifications]);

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
    iconSize: isDesktop ? 60 : isTablet ? 50 : 40,
    modalWidth: isDesktop ? '40%' : isTablet ? '60%' : '90%',
    actionsSpacing: isDesktop ? 16 : 8,
  });

  const dynamicStyles = getDynamicStyles();

  const handleCreateNotification = () => {
    if (!newNotification.title || !newNotification.message || !newNotification.date) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires.');
      return;
    }
    const newId = (notifications.length + 1).toString();
    const notification = {
      id: newId,
      ...newNotification,
    };
    setNotifications([notification, ...notifications]);
    setModalVisible(false);
    setNewNotification({ title: '', message: '', date: '', type: 'emploi', icon: 'briefcase-outline' });
    console.log('Nouvelle notification ajoutée:', notification);
  };

  const renderItem = ({ item }) => (
    <View style={[styles.card, { width: dynamicStyles.cardWidth, maxWidth: dynamicStyles.maxCardWidth, alignSelf: 'center' }]}>
      <View style={[styles.headerCard, { paddingHorizontal: dynamicStyles.paddingHorizontal }]}>
        <Ionicons
          name={item.icon}
          size={dynamicStyles.iconSize}
          color="#0077B5"
          style={styles.icon}
          accessibilityLabel={`Icône de ${item.type}`}
        />
        <View style={styles.domaineContainer}>
          <Text style={[styles.title, { fontSize: dynamicStyles.fontSizeTitle, fontFamily: 'Poppins_700Bold' }]}>{item.title}</Text>
          <Text style={[styles.subtitle, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>{item.date}</Text>
          <View style={styles.underline} />
        </View>
      </View>
      <Text style={[styles.message, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular', paddingHorizontal: dynamicStyles.paddingHorizontal }]}>{item.message}</Text>
      <View style={[styles.actionsContainer, { paddingHorizontal: dynamicStyles.paddingHorizontal / 2 }]}>
        <View style={[styles.actions, { flexWrap: 'wrap' }]}>
          <TouchableOpacity
            style={[styles.actionButton, { marginRight: dynamicStyles.actionsSpacing, maxWidth: '33%' }]}
            onPress={() => console.log(`Liker: ${item.id}`)}
            accessibilityLabel={`Liker la notification ${item.title} avec 5 likes`}
          >
            <Text style={[styles.countText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>5</Text>
            <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Like</Text>
            <Ionicons name="thumbs-up-outline" size={isDesktop ? 24 : 20} color="#0077B5" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, { marginRight: dynamicStyles.actionsSpacing, maxWidth: '33%' }]}
            onPress={() => console.log(`Commenter: ${item.id}`)}
            accessibilityLabel={`Commenter la notification ${item.title} avec 2 commentaires`}
          >
            <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Comment</Text>
            <Text style={[styles.countText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>2</Text>
            <Ionicons name="chatbubble-outline" size={isDesktop ? 24 : 20} color="#0077B5" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, { maxWidth: '33%' }]}
            onPress={() => console.log(`Partager: ${item.id}`)}
            accessibilityLabel={`Partager la notification ${item.title} avec 1 partage`}
          >
            <Ionicons name="share-outline" size={isDesktop ? 24 : 20} color="#0077B5" />
            <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Share</Text>
            <Text style={[styles.countText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>1</Text>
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
            data={notifications}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={[styles.list, { paddingHorizontal: dynamicStyles.paddingHorizontal, paddingVertical: 10 }]}
            inverted={Platform.OS === 'web'}
            key={isDesktop ? 'desktop' : isTablet ? 'tablet' : 'mobile'}
          />
          <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
            <View style={styles.modalContainer}>
              <View style={[styles.modalContent, { width: dynamicStyles.modalWidth, alignSelf: 'center' }]}>
                <Text style={[styles.modalTitle, { fontSize: dynamicStyles.fontSizeTitle, fontFamily: 'Poppins_700Bold' }]}>Ajouter une Notification</Text>
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="Titre"
                  value={newNotification.title}
                  onChangeText={(text) => setNewNotification({ ...newNotification, title: text })}
                  accessibilityLabel="Titre de la notification"
                />
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="Message"
                  value={newNotification.message}
                  onChangeText={(text) => setNewNotification({ ...newNotification, message: text })}
                  multiline
                  accessibilityLabel="Message de la notification"
                />
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="Date (ex: 25 Septembre 2025)"
                  value={newNotification.date}
                  onChangeText={(text) => setNewNotification({ ...newNotification, date: text })}
                  accessibilityLabel="Date de la notification"
                />
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="Type (ex: emploi, stage, evenement)"
                  value={newNotification.type}
                  onChangeText={(text) => setNewNotification({ ...newNotification, type: text })}
                  accessibilityLabel="Type de la notification"
                />
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="Icône (ex: briefcase-outline, school-outline)"
                  value={newNotification.icon}
                  onChangeText={(text) => setNewNotification({ ...newNotification, icon: text })}
                  accessibilityLabel="Icône de la notification"
                />
                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={[styles.publishButton, { paddingHorizontal: dynamicStyles.paddingHorizontal }]}
                    onPress={handleCreateNotification}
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
  icon: {
    marginRight: 14,
  },
  domaineContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontWeight: '700',
    color: '#181818',
  },
  subtitle: {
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
  message: {
    color: '#666',
    marginBottom: 18,
    lineHeight: 22,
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