import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Linking, TextInput, ScrollView } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const NousContacterAccueil = () => {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (!nom || !email || !message) {
      alert("Veuillez remplir tous les champs avant d'envoyer.");
      return;
    }

    // Simulation d'envoi — tu peux relier ton API ici
    alert(`Message envoyé avec succès !\n\nNom : ${nom}\nEmail : ${email}\nMessage : ${message}`);

    setNom('');
    setEmail('');
    setMessage('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>📞 Contactez-nous</Text>

      {/* Carte des contacts directs */}
      <View style={styles.card}>
        <TouchableOpacity style={styles.linkContainer} onPress={() => Linking.openURL('mailto:support@example.com')}>
          <FontAwesome name="envelope" size={22} color="#0077B5" style={styles.icon} />
          <Text style={styles.link}>support@example.com</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkContainer} onPress={() => Linking.openURL('tel:+123456789')}>
          <FontAwesome name="phone" size={22} color="#0077B5" style={styles.icon} />
          <Text style={styles.link}>+1 234 567 89</Text>
        </TouchableOpacity>
      </View>

      {/* Formulaire d'envoi */}
      <Text style={styles.subtitle}>💬 Envoyez-nous un message</Text>
      <View style={styles.formCard}>
        <TextInput
          style={styles.input}
          value={nom}
          onChangeText={setNom}
          placeholder="Votre nom"
          placeholderTextColor="#aaa"
        />
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Votre adresse email"
          keyboardType="email-address"
          placeholderTextColor="#aaa"
        />
        <TextInput
          style={[styles.input, { height: 120 }]}
          value={message}
          onChangeText={setMessage}
          placeholder="Votre message..."
          multiline
          placeholderTextColor="#aaa"
        />

        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <FontAwesome name="paper-plane" size={18} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.sendText}>Envoyer</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f0f4f8',
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0077B5',
    textAlign: 'center',
    marginVertical: 25,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  linkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  icon: {
    marginRight: 12,
  },
  link: {
    fontSize: 16,
    color: '#0077B5',
    fontWeight: '500',
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3,
  },
  input: {
    borderWidth: 1,
    borderColor: '#dfe3e6',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fafafa',
    fontSize: 15,
    marginBottom: 12,
  },
  sendButton: {
    backgroundColor: '#0077B5',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    shadowColor: '#0077B5',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
  sendText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default NousContacterAccueil;
