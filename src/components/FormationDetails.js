import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
  Dimensions,  // Pour responsive
  Platform,    // Pour web vs mobile
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';  // Utilisation d'Ionicons pour cohérence LinkedIn-like

const isImage = (url) => {
  if (!url) return false;
  return /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(url) ||
    (typeof url === 'string' && (url.includes('unsplash.com') || url.includes('images.')));
};

const isPDF = (url) => {
  if (!url) return false;
  return /\.pdf$/i.test(url) || url.toLowerCase().includes('.pdf');
};

const FormationDetails = ({ route }) => {
  const { formation } = route.params;

  // Détection de la taille d'écran pour responsive
  const { width } = Dimensions.get('window');
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;
  const fontSizeTitle = isDesktop ? 24 : isTablet ? 22 : 20;  // Polices ajustées pour titres
  const fontSizeLabel = isDesktop ? 18 : 16;  // Polices pour labels
  const fontSizeValue = isDesktop ? 16 : 14;  // Polices pour valeurs
  const paddingHorizontal = isDesktop ? 40 : isTablet ? 20 : 15;  // Paddings plus larges
  const cardWidth = isDesktop ? '70%' : isTablet ? '90%' : '100%';  // Carte plus large sur desktop/tablette

  if (!formation) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Aucune formation sélectionnée.</Text>
      </View>
    );
  }

  const handleInscription = () => {
    if (formation.email_contact) {
      Linking.openURL(`mailto:${formation.email_contact}`);
    }
  };

  const renderLogo = () => {
    const logoSource = formation.entreprise?.logo_url;
    if (!logoSource) return null;

    // Si logo local (number), sinon url
    return (
      <Image
        source={typeof logoSource === 'number' ? logoSource : { uri: logoSource }}
        style={styles.logo}
        resizeMode="contain"
      />
    );
  };

  // Style pour le bouton "S'inscrire" avec hover sur web
  const buttonStyle = [
    styles.button,
    {
      alignSelf: Platform.OS === 'web' && isDesktop ? 'center' : 'stretch',
      width: Platform.OS === 'web' && isDesktop ? '50%' : '100%',
    },
    Platform.OS === 'web' ? {
      transition: 'all 0.2s',
      ':hover': {
        backgroundColor: '#005582',  // Bleu plus foncé sur hover
        transform: 'scale(1.02)',
      },
    } : {},
  ];

  // Style pour le conteneur PDF avec hover sur web
  const pdfContainerStyle = [
    styles.pdfPlaceholder,
    Platform.OS === 'web' ? {
      transition: 'all 0.2s',
      ':hover': {
        backgroundColor: '#e0e0e0',  // Gris clair sur hover
        transform: 'scale(1.02)',
      },
    } : {},
  ];

  return (
    <ScrollView contentContainerStyle={[styles.container, { paddingHorizontal }]}>
      <View style={[styles.card, { width: cardWidth, alignSelf: 'center' }]}>
        <Text style={[styles.title, { fontSize: fontSizeTitle, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{formation.titre}</Text>

        <View style={[styles.entrepriseSection, { flexDirection: Platform.OS === 'web' && isDesktop ? 'column' : 'row', alignItems: 'center' }]}>
          {renderLogo()}
          <View style={[styles.entrepriseInfo, { alignItems: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start', marginLeft: Platform.OS === 'web' && isDesktop ? 0 : 12, marginTop: Platform.OS === 'web' && isDesktop ? 10 : 0 }]}>
            <Text style={[styles.entrepriseName, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{formation.entreprise?.nom_entreprise}</Text>
            <Text style={[styles.secteur, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{formation.entreprise?.secteur_geographique_nom}</Text>
          </View>
        </View>

        <View style={[styles.flyerContainer, { alignItems: 'center' }]}>
          {formation.fichier && isImage(formation.fichier) ? (
            <Image
              source={typeof formation.fichier === 'number' ? formation.fichier : { uri: formation.fichier }}
              style={[styles.flyer, { alignSelf: 'center' }]}
              resizeMode="cover"
            />
          ) : formation.fichier && isPDF(formation.fichier) ? (
            <TouchableOpacity 
              style={pdfContainerStyle} 
              onPress={() => Linking.openURL(formation.fichier)}
              activeOpacity={0.8}
            >
              <Ionicons name="document-outline" size={60} color="#e74c3c" />
              <Text style={{ marginTop: 8, color: '#e74c3c', textDecorationLine: 'underline', fontSize: fontSizeValue }}>
                Ouvrir le fichier PDF
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>

        <View style={styles.details}>
          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="document-text-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Description :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{formation.description}</Text>

          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="location-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Localisation :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{formation.localisation}</Text>

          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="calendar-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Date de début :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{formation.date_debut}</Text>

          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="calendar-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Date de fin :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{formation.date_fin}</Text>

          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="school-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Pré-requis :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{formation.prerequis}</Text>

          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="mail-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Contact :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{formation.email_contact}</Text>

          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="business-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Domaine d’intervention :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{formation.entreprise?.domaine_intervention}</Text>

          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="briefcase-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Type d'entreprise :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{formation.entreprise?.type_entreprise_nom}</Text>

          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="globe-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Site web :</Text>
          </View>
          <Text
            style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left', color: '#3498db' }]}
            onPress={() => {
              const url = formation.entreprise?.site_web;
              if (url) Linking.openURL(url);
            }}
          >
            {formation.entreprise?.site_web}
          </Text>
        </View>

        <TouchableOpacity 
          style={buttonStyle} 
          onPress={handleInscription}
          activeOpacity={0.8}
        >
          <Ionicons name="send-outline" size={20} color="white" style={{ marginRight: 8 }} />
          <Text style={styles.buttonText}>S'inscrire</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 15,
    backgroundColor: '#f4f4f4',  // Fond gris clair LinkedIn-like
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    elevation: 3,  // Ombre sur Android
    shadowColor: '#000',  // Ombre sur iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#0077B5',  // Bleu LinkedIn
  },
  entrepriseSection: {
    marginBottom: 15,
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 10,
  },
  entrepriseInfo: {
    flexShrink: 1,
  },
  entrepriseName: {
    fontWeight: 'bold',
    color: '#0077B5',  // Bleu LinkedIn
  },
  secteur: {
    color: '#888',
  },
  flyerContainer: {
    marginBottom: 20,
  },
  flyer: {
    width: '100%',
    height: 200,
    borderRadius: 10,
  },
  pdfPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 20,
    borderRadius: 10,
    backgroundColor: '#fafafa',
  },
  details: {
    marginBottom: 30,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 2,
  },
  detailIcon: {
    marginRight: 8,
  },
  label: {
    fontWeight: 'bold',
    color: '#0077B5',  // Bleu LinkedIn pour labels
  },
  value: {
    color: '#333',
    lineHeight: 22,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0077B5',  // Bleu LinkedIn pour le bouton
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
});

export default FormationDetails;
