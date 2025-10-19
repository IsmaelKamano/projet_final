import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Dimensions,  // Pour responsive
  Platform,    // Pour web vs mobile
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';  // Utilisation d'Ionicons pour cohérence LinkedIn-like

const isImage = (url) => {
  if (!url) return false;
  return /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(url) ||
    url.includes('unsplash.com') ||
    url.includes('images.');
};

const isPDF = (url) => {
  if (!url) return false;
  return /\.pdf$/i.test(url) || url.toLowerCase().includes('.pdf');
};

const OffreEmploiDetail = ({ route }) => {
  const { offre } = route.params;

  // Détection de la taille d'écran pour responsive
  const { width } = Dimensions.get('window');
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;
  const fontSizeTitle = isDesktop ? 24 : isTablet ? 22 : 20;  // Polices ajustées pour titres
  const fontSizeLabel = isDesktop ? 18 : 16;  // Polices pour labels
  const fontSizeValue = isDesktop ? 16 : 14;  // Polices pour valeurs
  const paddingHorizontal = isDesktop ? 40 : isTablet ? 20 : 15;  // Paddings plus larges
  const cardWidth = isDesktop ? '70%' : isTablet ? '90%' : '100%';  // Carte plus large sur desktop/tablette

  if (!offre) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Aucune information disponible.</Text>
      </View>
    );
  }

  const handleApplyPress = () => {
    if (offre.contact) {
      Linking.openURL(`mailto:${offre.contact}`);
    }
  };

  const renderLogo = () => {
    const logoSource = offre.entreprise?.logo_url;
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

  // Style pour le bouton "Postuler" avec hover sur web
  const applyButtonStyle = [
    styles.applyButton,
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
    styles.pdfContainer,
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
        <View style={[styles.header, { flexDirection: Platform.OS === 'web' && isDesktop ? 'column' : 'row', alignItems: 'center' }]}>
          {renderLogo()}
          <View style={[styles.headerText, { alignItems: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start', marginLeft: Platform.OS === 'web' && isDesktop ? 0 : 15, marginTop: Platform.OS === 'web' && isDesktop ? 10 : 0 }]}>
            <Text style={[styles.companyName, { fontSize: fontSizeTitle, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{offre.entreprise?.nom_entreprise}</Text>
            <Text style={[styles.location, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{offre.entreprise?.secteur_geographique}</Text>
            <Text style={[styles.poste, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{offre.poste}</Text>
          </View>
        </View>

        <View style={[styles.imageContainer, { alignItems: 'center' }]}>
          {offre.fichier_url && isImage(offre.fichier_url) ? (
            <Image
              source={typeof offre.fichier_url === 'number' ? offre.fichier_url : { uri: offre.fichier_url }}
              style={[styles.image, { alignSelf: 'center' }]}
              resizeMode="cover"
            />
          ) : offre.fichier_url && isPDF(offre.fichier_url) ? (
            <TouchableOpacity 
              style={pdfContainerStyle} 
              onPress={() => Linking.openURL(offre.fichier_url)}
              activeOpacity={0.8}
            >
              <Ionicons name="document-outline" size={60} color="#d32f2f" />
              <Text style={{ marginTop: 10, fontSize: fontSizeValue, color: '#d32f2f', fontWeight: 'bold', textDecorationLine: 'underline' }}>
                Ouvrir le fichier PDF
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>

        <View style={styles.details}>
          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="briefcase-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Type d'offre :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{offre.type_offre}</Text>

          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="document-text-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Description :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{offre.description}</Text>

          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="star-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Compétences requises :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{offre.competences}</Text>

          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="calendar-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Date de début :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{offre.date_debut}</Text>

          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="time-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Date limite :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{offre.date_limite}</Text>

          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="pricetag-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Tags :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{offre.tags}</Text>

          <View style={[styles.detailRow, { justifyContent: Platform.OS === 'web' && isDesktop ? 'center' : 'flex-start' }]}>
            <Ionicons name="mail-outline" size={20} color="#0077B5" style={styles.detailIcon} />
            <Text style={[styles.label, { fontSize: fontSizeLabel, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>Contact :</Text>
          </View>
          <Text style={[styles.value, { fontSize: fontSizeValue, textAlign: Platform.OS === 'web' && isDesktop ? 'center' : 'left' }]}>{offre.contact}</Text>
        </View>

        <TouchableOpacity 
          style={applyButtonStyle} 
          onPress={handleApplyPress}
          activeOpacity={0.8}
        >
          <Ionicons name="send-outline" size={20} color="white" style={{ marginRight: 8 }} />
          <Text style={styles.applyButtonText}>Postuler</Text>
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
    fontSize: 16,
    color: 'red',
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
  header: {
    marginBottom: 15,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  headerText: {
    flex: 1,
  },
  companyName: {
    fontWeight: 'bold',
    color: '#0077B5',  // Bleu LinkedIn
  },
  location: {
    color: 'gray',
    marginVertical: 3,
  },
  poste: {
    fontStyle: 'italic',
    color: '#333',
  },
  imageContainer: {
    marginBottom: 15,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 15,
  },
  pdfContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
  details: {
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  detailIcon: {
    marginRight: 8,
  },
  label: {
    fontWeight: 'bold',
    color: '#0077B5',  // Bleu LinkedIn pour labels
  },
  value: {
    marginTop: 3,
    color: '#333',
    lineHeight: 22,
  },
  applyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0077B5',  // Bleu LinkedIn pour le bouton
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    marginTop: 20,
  },
  applyButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default OffreEmploiDetail;
