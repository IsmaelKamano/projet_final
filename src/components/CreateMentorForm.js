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

export default function CreateMentorForm({ visible, onClose, onSubmit }) {
  const [newMentor, setNewMentor] = useState({
    name: '',
    specialty: '',
    description: '',
    avatar: 'https://randomuser.me/api/portraits/lego/1.jpg',
    videoId: '',
  });

  const { width } = Dimensions.get('window');
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_700Bold,
  });

  if (!fontsLoaded) return null;

  const handleSubmit = () => {
    if (!newMentor.name || !newMentor.specialty || !newMentor.description || !newMentor.videoId) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    onSubmit(newMentor);
    setNewMentor({ name: '', specialty: '', description: '', avatar: 'https://randomuser.me/api/portraits/lego/1.jpg', videoId: '' });
  };

  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={[styles.modalContent, { width: isDesktop ? '40%' : isTablet ? '60%' : '90%', alignSelf: 'center' }]}>
          <Text style={[styles.modalTitle, { fontFamily: 'Poppins_700Bold' }]}>Ajouter un Mentor</Text>
          <TextInput style={[styles.input, { fontFamily: 'Poppins_400Regular' }]} placeholder="Nom" value={newMentor.name} onChangeText={(text) => setNewMentor({ ...newMentor, name: text })} />
          <TextInput style={[styles.input, { fontFamily: 'Poppins_400Regular' }]} placeholder="Spécialité" value={newMentor.specialty} onChangeText={(text) => setNewMentor({ ...newMentor, specialty: text })} />
          <TextInput style={[styles.input, { fontFamily: 'Poppins_400Regular' }]} placeholder="Description" value={newMentor.description} onChangeText={(text) => setNewMentor({ ...newMentor, description: text })} multiline />
          <TextInput style={[styles.input, { fontFamily: 'Poppins_400Regular' }]} placeholder="URL Avatar (optionnel)" value={newMentor.avatar} onChangeText={(text) => setNewMentor({ ...newMentor, avatar: text })} />
          <TextInput style={[styles.input, { fontFamily: 'Poppins_400Regular' }]} placeholder="ID Vidéo YouTube" value={newMentor.videoId} onChangeText={(text) => setNewMentor({ ...newMentor, videoId: text })} />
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
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  modalContent: { backgroundColor: '#fff', borderRadius: 10, padding: 20, elevation: 5 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, color: '#181818' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 10, marginBottom: 10, color: '#333' },
  modalActions: { flexDirection: 'row', justifyContent: 'space-between' },
  publishButton: { backgroundColor: '#0077B5', padding: 10, borderRadius: 5, flex: 1, alignItems: 'center', marginRight: 10 },
  publishText: { color: '#fff', fontWeight: 'bold' },
  cancelButton: { backgroundColor: '#ccc', padding: 10, borderRadius: 5, flex: 1, alignItems: 'center' },
  cancelText: { color: '#333' },
});
