import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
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

const initialProfil = {
  name: 'Amina Cherif',
  profession: 'Développeuse Full Stack',
  description: 'Experte en JavaScript, React, et Node.js. Passionnée par le mentorat.',
  avatar: 'https://randomuser.me/api/portraits/women/72.jpg',
};

export default function Profils() {
  const [profil, setProfil] = useState(initialProfil);
  const [modalVisible, setModalVisible] = useState(false);
  const [editProfil, setEditProfil] = useState(profil);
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
    console.log('Profil loaded:', profil);
  }, [fontsLoaded, width, profil]);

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
    avatarSize: isDesktop ? 60 : isTablet ? 50 : 40,
    modalWidth: isDesktop ? '40%' : isTablet ? '60%' : '90%',
  });

  const dynamicStyles = getDynamicStyles();

  const handleEditProfil = () => {
    if (!editProfil.name || !editProfil.profession || !editProfil.description) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires.');
      return;
    }
    setProfil(editProfil);
    setModalVisible(false);
    console.log('Profil mis à jour:', editProfil);
  };

  const renderProfil = () => (
    <View style={[styles.card, { width: dynamicStyles.cardWidth, maxWidth: dynamicStyles.maxCardWidth, alignSelf: 'center' }]}>
      <View style={[styles.headerCard, { paddingHorizontal: dynamicStyles.paddingHorizontal }]}>
        <Image
          source={{ uri: profil.avatar }}
          style={[styles.avatar, { width: dynamicStyles.avatarSize, height: dynamicStyles.avatarSize }]}
          accessibilityLabel="Avatar du profil"
        />
        <View style={styles.domaineContainer}>
          <Text style={[styles.name, { fontSize: dynamicStyles.fontSizeTitle, fontFamily: 'Poppins_700Bold' }]}>{profil.name}</Text>
          <Text style={[styles.profession, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>{profil.profession}</Text>
          <View style={styles.underline} />
        </View>
      </View>
      <Text style={[styles.description, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular', paddingHorizontal: dynamicStyles.paddingHorizontal }]}>{profil.description}</Text>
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
          <Header utiliserBoutonCreer={true} boutonCreerLabel="Modifier" onCreatePress={() => {
            setEditProfil(profil);
            setModalVisible(true);
          }} />
          <View style={[styles.list, { paddingHorizontal: dynamicStyles.paddingHorizontal, paddingVertical: 10 }]}>
            {renderProfil()}
          </View>
          <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
            <View style={styles.modalContainer}>
              <View style={[styles.modalContent, { width: dynamicStyles.modalWidth, alignSelf: 'center' }]}>
                <Text style={[styles.modalTitle, { fontSize: dynamicStyles.fontSizeTitle, fontFamily: 'Poppins_700Bold' }]}>Modifier le Profil</Text>
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="Nom"
                  value={editProfil.name}
                  onChangeText={(text) => setEditProfil({ ...editProfil, name: text })}
                  accessibilityLabel="Nom du profil"
                />
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="Profession"
                  value={editProfil.profession}
                  onChangeText={(text) => setEditProfil({ ...editProfil, profession: text })}
                  accessibilityLabel="Profession du profil"
                />
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="Description"
                  value={editProfil.description}
                  onChangeText={(text) => setEditProfil({ ...editProfil, description: text })}
                  multiline
                  accessibilityLabel="Description du profil"
                />
                <TextInput
                  style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                  placeholder="URL Avatar (optionnel)"
                  value={editProfil.avatar}
                  onChangeText={(text) => setEditProfil({ ...editProfil, avatar: text })}
                  accessibilityLabel="URL de l'avatar"
                />
                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={[styles.publishButton, { paddingHorizontal: dynamicStyles.paddingHorizontal }]}
                    onPress={handleEditProfil}
                  >
                    <Text style={[styles.publishText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_700Bold' }]}>Enregistrer</Text>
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
  profession: {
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