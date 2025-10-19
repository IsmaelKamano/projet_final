import React, { useState } from 'react';
import {
  View,
  Modal,
  TextInput,
  TouchableOpacity,
  Text,
  Dimensions,
  Alert,
  StyleSheet,
} from 'react-native';
import { useFonts, Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';

const CreateStoryForm = ({ visible, onClose, onSubmit }) => {
  const [newStory, setNewStory] = useState({
    name: '',
    specialty: '',
    description: '',
    avatar: 'https://randomuser.me/api/portraits/lego/1.jpg',
    videoUrl: '',
    image: '',
    lieu: '',
    impact: '',
  });
  const [isVideoContent, setIsVideoContent] = useState(true);

  const { width } = Dimensions.get('window');
  const isDesktop = width >= 1024;
  const isTablet = width >= 600 && width < 1024;
  const dynamicStyles = {
    fontSizeTitle: isDesktop ? 26 : isTablet ? 22 : 20,
    fontSizeText: isDesktop ? 20 : isTablet ? 18 : 16,
    modalWidth: isDesktop ? '40%' : isTablet ? '60%' : '90%',
  };

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return null; // Ou un loader simple
  }

  const handleSubmit = () => {
    if (!newStory.name || !newStory.specialty || !newStory.description || !newStory.lieu || !newStory.impact) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires.');
      return;
    }

    const videoIdMatch = newStory.videoUrl.match(/(?:youtube\.com\/.*v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    const date = new Date().toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    const story = {
      name: newStory.name,
      specialty: newStory.specialty,
      description: newStory.description,
      avatar: newStory.avatar || 'https://randomuser.me/api/portraits/lego/1.jpg',
      date,
      lieu: newStory.lieu,
      impact: newStory.impact,
      comments: [], // Initialiser vide
      ...(isVideoContent && videoIdMatch ? { videoId: videoIdMatch[1] } : { image: newStory.image }),
    };

    onSubmit(story); // Envoie au parent
    setNewStory({ // Reset
      name: '',
      specialty: '',
      description: '',
      avatar: 'https://randomuser.me/api/portraits/lego/1.jpg',
      videoUrl: '',
      image: '',
      lieu: '',
      impact: '',
    });
    onClose(); // Ferme la modal
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={[styles.modalContent, { width: dynamicStyles.modalWidth, alignSelf: 'center' }]}>
          <Text style={[styles.modalTitle, { fontSize: dynamicStyles.fontSizeTitle, fontFamily: 'Poppins_700Bold' }]}>Créer une nouvelle histoire</Text>
          <TextInput
            style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
            placeholder="Nom de l'auteur"
            value={newStory.name}
            onChangeText={(text) => setNewStory({ ...newStory, name: text })}
          />
          <TextInput
            style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
            placeholder="Titre de l'histoire (spécialité)"
            value={newStory.specialty}
            onChangeText={(text) => setNewStory({ ...newStory, specialty: text })}
          />
          <TextInput
            style={[styles.input, { height: 100, fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
            placeholder="Description de l'histoire"
            value={newStory.description}
            onChangeText={(text) => setNewStory({ ...newStory, description: text })}
            multiline
          />
          <TextInput
            style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
            placeholder="Lieu"
            value={newStory.lieu}
            onChangeText={(text) => setNewStory({ ...newStory, lieu: text })}
          />
          <TextInput
            style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
            placeholder="Impact"
            value={newStory.impact}
            onChangeText={(text) => setNewStory({ ...newStory, impact: text })}
          />
          <TextInput
            style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
            placeholder="URL de l'avatar (optionnel)"
            value={newStory.avatar}
            onChangeText={(text) => setNewStory({ ...newStory, avatar: text })}
          />
          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[styles.toggleButton, isVideoContent ? styles.toggleActive : null]}
              onPress={() => setIsVideoContent(true)}
            >
              <Text style={[styles.toggleText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_700Bold' }]}>Vidéo</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleButton, !isVideoContent ? styles.toggleActive : null]}
              onPress={() => setIsVideoContent(false)}
            >
              <Text style={[styles.toggleText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_700Bold' }]}>Image</Text>
            </TouchableOpacity>
          </View>
          {isVideoContent ? (
            <TextInput
              style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
              placeholder="URL de la vidéo YouTube"
              value={newStory.videoUrl}
              onChangeText={(text) => setNewStory({ ...newStory, videoUrl: text })}
            />
          ) : (
            <TextInput
              style={[styles.input, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
              placeholder="URL de l'image"
              value={newStory.image}
              onChangeText={(text) => setNewStory({ ...newStory, image: text })}
            />
          )}
          <View style={styles.modalActions}>
            <TouchableOpacity style={styles.publishButton} onPress={handleSubmit}>
              <Text style={[styles.publishText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_700Bold' }]}>Publier</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={[styles.cancelText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_700Bold' }]}>Annuler</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// Styles (identiques à avant)
const styles = StyleSheet.create({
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
  },
  modalTitle: {
    fontWeight: '600',
    marginBottom: 10,
    color: '#181818',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e4e6eb',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#f6f7f9',
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  toggleButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e4e6eb',
    marginHorizontal: 5,
  },
  toggleActive: {
    backgroundColor: '#0077B5',
    borderColor: '#0077B5',
  },
  toggleText: {
    color: '#fff',
    fontWeight: '600',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  publishButton: {
    backgroundColor: '#0077B5',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
    marginRight: 10,
  },
  publishText: {
    color: '#fff',
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: '#f6f7f9',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e4e6eb',
  },
  cancelText: {
    color: '#666',
    fontWeight: '600',
  },
});

export default CreateStoryForm;
