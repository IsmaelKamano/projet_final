import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';  // Icônes pour boutons

const Profilperson = () => {
  // Placeholders pour le profil connecté (remplace par des données réelles via props/state/API)
  const user = {
    name: 'John Doe',
    bio: 'Entrepreneur passionné par les startups tech.',
    avatar: 'https://example.com/avatar.jpg',  // Ou utilise une image locale
  };

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: user.avatar }}
        style={styles.avatar}
      />
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.bio}>{user.bio}</Text>
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.button}>
          <FontAwesome name="edit" size={16} color="#fff" />
          <Text style={styles.buttonText}>Modifier profil</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <FontAwesome name="eye" size={16} color="#fff" />
          <Text style={styles.buttonText}>Voir profil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    margin: 10,
    elevation: 2,  // Ombre pour design
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,  // Rond
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0077B5',  // Bleu LinkedIn
    marginBottom: 5,
  },
  bio: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 15,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  button: {
    backgroundColor: '#0077B5',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 6,
  },
});

export default Profilperson;
