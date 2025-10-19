import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Button, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native'; // Pour récupérer les params (ex. startupId)

const Join = ({ navigation }) => {
  const route = useRoute();
  const startupId = route.params?.startupId; // Récupère l'ID de la startup passé via navigation

  // Liste statique des types de partenaires (ajoute/enlève comme tu veux)
  const partnerTypes = [
    { id: '1', label: 'Partenaire Technique' },
    { id: '2', label: 'Partenaire Financier' },
    { id: '3', label: 'Partenaire Marketing' },
    { id: '4', label: 'Partenaire Logistique' },
    { id: '5', label: 'Autre' },
  ];

  const [selectedType, setSelectedType] = useState(null); // State pour le type sélectionné

  const handleSelect = (id) => {
    setSelectedType(id); // Sélection unique
  };

  const handleSubmit = () => {
    if (!selectedType) {
      alert('Veuillez sélectionner un type de partenariat.');
      return;
    }
    // Logique d'envoi (ex. API) – pour l'instant, un alert simple
    alert(`Demande envoyée pour la startup ${startupId} en tant que ${partnerTypes.find(type => type.id === selectedType).label}`);
    // Optionnel : Retour à l'écran précédent
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Comment voulez-vous être partenaire de cette startup ?</Text>
      <FlatList
        data={partnerTypes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => handleSelect(item.id)}
          >
            <View style={[styles.radio, selectedType === item.id && styles.radioSelected]} />
            <Text style={styles.label}>{item.label}</Text>
          </TouchableOpacity>
        )}
      />
      <Button title="Envoyer" onPress={handleSubmit} color="#0077B5" />
      <Button title="Annuler" onPress={() => navigation.goBack()} color="gray" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f2f5' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  item: { flexDirection: 'row', alignItems: 'center', padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#0077B5', marginRight: 10 },
  radioSelected: { backgroundColor: '#0077B5' },
  label: { fontSize: 16 },
});

export default Join;
