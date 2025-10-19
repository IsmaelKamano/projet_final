import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';  // Icônes

const profilsData = [
  { id: '1', name: 'John Doe', role: 'Entrepreneur', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
  { id: '2', name: 'Jane Smith', role: 'Investisseur', avatar: 'https://randomuser.me/api/portraits/women/2.jpg' },
  // Ajoute plus ou connecte à une API (utilise des URIs réels pour avatars)
];

const ProfilAccueil = () => {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.role}>{item.role}</Text>
      </View>
      <TouchableOpacity style={styles.followButton}>
        <FontAwesome name="plus" size={14} color="#fff" />
        <Text style={styles.followText}>Suivre</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Suggestions de Profils</Text>
      <FlatList
        data={profilsData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 10 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f6f7f9',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0077B5',
    marginBottom: 15,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
    marginBottom: 10,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  role: {
    fontSize: 14,
    color: '#666',
  },
  followButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0077B5',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  followText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 6,
  },
});

export default ProfilAccueil;
