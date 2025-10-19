import React, { useRef } from 'react';
import { View, TouchableHighlight, Text, Animated } from 'react-native';
import couleur from '../utils/couleurs/couleurs'; // Assumé existant – sinon, utilise les const ci-dessus

const BoutonConnexion = ({
  hauteur = 30,
  largeur = 'auto',
  _action = () => alert("Définissez l'action du bouton avec le parametre _action"),
  titre = "Votre Bouton",
  arondiDuBordurBouton = 5,
  tailleTitre = 16,
  epaisseurTitre = 'bold',
  couleurDeFond = couleur.vertTransparent || '#4CAF50', // Vert par défaut
  couleurTitre = '#FFFFFF', // Blanc par défaut pour contraste
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.95, friction: 5, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, friction: 5, useNativeDriver: true }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableHighlight
        onPress={_action}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={{
          height: hauteur,
          width: largeur,
          borderRadius: arondiDuBordurBouton,
          backgroundColor: couleurDeFond,
          alignItems: 'center',
          justifyContent: 'center',
          padding: 10,
        }}
        underlayColor={couleur.noirParticulier || '#000000'}
      >
        <Text style={{ fontSize: tailleTitre, fontWeight: epaisseurTitre, color: couleurTitre }}>
          {titre}
        </Text>
      </TouchableHighlight>
    </Animated.View>
  );
};

export default BoutonConnexion;
