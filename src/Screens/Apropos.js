import React, { useState } from 'react';  // Ajout de useState pour modal
import {
  StyleSheet,
  View,
  ScrollView,
  Linking,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  Dimensions,  // Pour responsive
  Platform,  // Pour web vs mobile
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';  // Icônes pour boutons et accents (LinkedIn-like)
import Header from '../components/Header';  // Header pour cohérence (assure-toi qu'il existe)

export default function AboutScreen() {
  const [modalVisible, setModalVisible] = useState(false);  // Modal pour suggestion de mise à jour
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    suggestion: '',
  });

  // Détection de la taille d'écran pour responsive
  const { width } = Dimensions.get('window');
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;
  const cardWidth = isDesktop ? '60%' : isTablet ? '80%' : '100%';  // Carte plus large sur desktop/tablette
  const fontSizeTitle = isDesktop ? 24 : 22;  // Polices ajustées
  const fontSizeParagraph = isDesktop ? 18 : 16;  // Polices ajustées pour paragraphes
  const paddingHorizontal = isDesktop ? 40 : isTablet ? 20 : 16;  // Paddings plus larges

  // Fonction pour lien "En savoir plus"
  const learnMore = () => {
    Linking.openURL('https://kjs.group');  // Remplace par le vrai URL si besoin
  };

  // Fonction pour envoyer la suggestion (simulé)
  const handleSendSuggestion = () => {
    if (!formData.name || !formData.email || !formData.suggestion) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }
    // Ici, tu peux implémenter une vraie API pour envoyer le feedback
    Alert.alert('Succès', 'Votre suggestion a été envoyée !');
    setModalVisible(false);
    setFormData({ name: '', email: '', suggestion: '' });  // Reset form
  };

  return (
    <View style={styles.container}>
      <Header utiliserBoutonCreer={true} onCreatePress={() => setModalVisible(true)} />  {/* Header avec bouton pour ouvrir modal */}

      {/* Modal pour suggestion de mise à jour */}
      <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={[styles.modalContent, { width: isDesktop ? '40%' : isTablet ? '60%' : '90%', alignSelf: 'center' }]}>
            <Text style={styles.modalTitle}>Suggérer une Mise à Jour</Text>
            <TextInput
              style={styles.input}
              placeholder="Votre Nom"
              value={formData.name}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Votre Email"
              value={formData.email}
              onChangeText={(text) => setFormData({ ...formData, email: text })}
              keyboardType="email-address"
            />
            <TextInput
              style={styles.input}
              placeholder="Votre Suggestion"
              value={formData.suggestion}
              onChangeText={(text) => setFormData({ ...formData, suggestion: text })}
              multiline
              numberOfLines={4}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.publishButton} onPress={handleSendSuggestion}>
                <Text style={styles.publishText}>Envoyer</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelText}>Annuler</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <ScrollView contentContainerStyle={[styles.scrollContainer, { paddingHorizontal }]}>
        <TouchableOpacity 
          style={[styles.card, { width: cardWidth, alignSelf: 'center' }]} 
          activeOpacity={0.9}  // Effet press sur mobile
          // Effet hover sur web (scale et ombre) – Note: Pour React Native Web, les styles hover sont gérés via des objets de style spéciaux
          {...(Platform.OS === 'web' ? {
            onMouseEnter: () => {},  // Peut être utilisé pour des états si besoin (mais pas implémenté ici pour simplicité)
            style: {
              transition: 'all 0.2s',
              ':hover': {
                transform: 'scale(1.02)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',  // Ombre accrue sur hover
              },
            },
          } : {})}
        >
          <View style={styles.cardHeader}>
            <Ionicons name="information-circle-outline" size={28} color="#0077B5" style={styles.icon} />  {/* Icône LinkedIn-like */}
            <Text style={[styles.title, { fontSize: fontSizeTitle }]}>À propos de KJS.Group</Text>
          </View>
          <Text style={[styles.paragraph, { fontSize: fontSizeParagraph }]}>
            KJS.Group est une entreprise technologique spécialisée dans la
            conception de logiciels, le développement d’outils numériques
            sur mesure, la formation informatique et l’intégration de solutions réseau.
          </Text>
          <Text style={[styles.paragraph, { fontSize: fontSizeParagraph }]}>
            Notre mission est de soutenir la transformation digitale des entreprises
            en proposant des solutions innovantes, fiables et adaptées à leurs besoins.
          </Text>
          <Text style={[styles.paragraph, { fontSize: fontSizeParagraph }]}>
            Grâce à notre expertise, nous accompagnons nos clients dans chaque
            étape de leurs projets, de l’idée à la mise en œuvre.
          </Text>
          <TouchableOpacity style={styles.learnMoreButton} onPress={learnMore}>
            <Ionicons name="arrow-forward-circle-outline" size={20} color="white" style={{ marginRight: 8 }} />
            <Text style={styles.learnMoreText}>En savoir plus</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',  // Fond gris clair LinkedIn-like
  },
  scrollContainer: {
    paddingVertical: 16,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    elevation: 3,  // Ombre sur Android
    shadowColor: '#000',  // Ombre sur iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    marginRight: 8,
  },
  title: {
    fontSize: 22,  // Valeur de base, ajustée dynamiquement
    fontWeight: 'bold',
    color: '#0077B5',  // Bleu LinkedIn
  },
  paragraph: {
    fontSize: 16,  // Valeur de base, ajustée dynamiquement
    marginBottom: 12,
    lineHeight: 22,
    color: '#333',
  },
  learnMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0077B5',  // Bleu LinkedIn pour le bouton
    padding: 12,
    borderRadius: 6,
    marginTop: 16,
    justifyContent: 'center',
    ...(Platform.OS === 'web' ? { // Hover pour le bouton sur web
      transition: 'all 0.2s',
      ':hover': {
        backgroundColor: '#005582',  // Bleu plus foncé sur hover
      },
    } : {}),
  },
  learnMoreText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',  // Fond semi-transparent
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#0077B5',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
    fontSize: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  publishButton: {
    backgroundColor: '#0077B5',
    padding: 12,
    borderRadius: 6,
    flex: 1,
    marginRight: 8,
    alignItems: 'center',
  },
  publishText: {
    color: 'white',
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#ddd',
    padding: 12,
    borderRadius: 6,
    flex: 1,
    alignItems: 'center',
  },
  cancelText: {
    color: '#333',
    fontWeight: 'bold',
  },
});
