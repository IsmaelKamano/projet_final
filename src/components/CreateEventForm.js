import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useFonts, Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';

export default function CreateEventForm({ visible, onClose, onSubmit }) {
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '',
    image: 'https://picsum.photos/600/300?random',
  });

  const { width } = Dimensions.get('window');
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return null; // Ou un loader
  }

  const handleSubmit = () => {
    if (!newEvent.title || !newEvent.description || !newEvent.date) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    onSubmit(newEvent);
    setNewEvent({ title: '', description: '', date: '', image: 'https://picsum.photos/600/300?random' });
  };

  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={[styles.modalContent, { width: isDesktop ? '40%' : isTablet ? '60%' : '90%', alignSelf: 'center' }]}>
          <Text style={[styles.modalTitle, { fontFamily: 'Poppins_700Bold' }]}>Ajouter un Événement</Text>
          <TextInput
            style={[styles.input, { fontFamily: 'Poppins_400Regular' }]}
            placeholder="Titre"
            value={newEvent.title}
            onChangeText={(text) => setNewEvent({ ...newEvent, title: text })}
          />
          <TextInput
            style={[styles.input, { fontFamily: 'Poppins_400Regular' }]}
            placeholder="Description"
            value={newEvent.description}
            onChangeText={(text) => setNewEvent({ ...newEvent, description: text })}
            multiline
          />
          <TextInput
            style={[styles.input, { fontFamily: 'Poppins_400Regular' }]}
            placeholder="Date (ex: 20 Septembre 2025)"
            value={newEvent.date}
            onChangeText={(text) => setNewEvent({ ...newEvent, date: text })}
          />
          <TextInput
            style={[styles.input, { fontFamily: 'Poppins_400Regular' }]}
            placeholder="URL Image (optionnel)"
            value={newEvent.image}
            onChangeText={(text) => setNewEvent({ ...newEvent, image: text })}
          />
          <View style={styles.modalActions}>
            <TouchableOpacity style={styles.publishButton} onPress={handleSubmit}>
              <Text style={[styles.publishText, { fontFamily: 'Poppins_700Bold' }]}>Publier</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={[styles.cancelText, { fontFamily: 'Poppins_400Regular' }]}>Annuler</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#181818',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    color: '#333',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  publishButton: {
    backgroundColor: '#0077B5',
    padding: 10,
    borderRadius: 5,
    flex: 1,
    alignItems: 'center',
    marginRight: 10,
  },
  publishText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    flex: 1,
    alignItems: 'center',
  },
  cancelText: {
    color: '#333',
  },
});
