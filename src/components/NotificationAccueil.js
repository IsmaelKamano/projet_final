import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';  // Ajout icônes

const notificationsData = [
  { id: '1', text: 'Nouvelle startup ajoutée !', time: 'Il y a 2h' },
  { id: '2', text: 'Quelqu\'un a liké votre post.', time: 'Il y a 1 jour' },
  { id: '3', text: 'Mise à jour sur GreenTech.', time: 'Il y a 3 jours' },
  // Ajoute plus ou connecte à une API
];

const NotificationAccueil = () => {
  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card}>
      <FontAwesome name="bell" size={20} color="#0077B5" style={styles.icon} />
      <View style={styles.content}>
        <Text style={styles.text}>{item.text}</Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={notificationsData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={styles.flatList}
        contentContainerStyle={styles.contentContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexGrow: 1,
    width: '100%',
    height: '100%',
    margin: 0,
    padding: 0,
    overflow: 'hidden',
    backgroundColor: '#f6f7f9',
  },
  flatList: {
    flex: 1,
    flexGrow: 1,
    width: '100%',
    height: '100%',
    margin: 0,
    padding: 0,
  },
  contentContainer: {
    flexGrow: 1,
    padding: 0,
    margin: 0,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e4e6eb',
    backgroundColor: '#fff',
    elevation: 2,  // Ombre subtile
    borderRadius: 8,  // Arrondi
    marginVertical: 5,
  },
  icon: {
    marginRight: 10,
  },
  content: {
    flex: 1,
  },
  text: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  time: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
});

export default NotificationAccueil;
