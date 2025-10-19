import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  Text,
  Image,
  Linking,
  TouchableOpacity,
  Dimensions,
  Platform,
  SafeAreaView,
  ScrollView,
  Share,
  Alert,
  TextInput,
} from 'react-native';
import { Card, Paragraph, Avatar } from 'react-native-paper';
import { FontAwesome } from '@expo/vector-icons';
import { useFonts, Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';
import Header from '../components/Header';
import ProfilAccueil from '../components/ProfilAccueil';
import NousContacterAccueil from '../components/NousContacterAccueil';
import NotificationAccueil from '../components/NotificationAccueil';
import Profilperson from '../components/Profilperson';
import CreateStoryForm from '../components/CreateStoryForm';

const initialStories = [
  {
    id: '1',
    name: 'Amina B.',
    specialty: 'Éducation sociale',
    description: 'Après son diplôme, Amina a lancé une startup sociale à succès...',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    videoId: 'Ke90Tje7VS0',
    date: '12 Juin 2024',
    lieu: 'Dakar',
    impact: 'A aidé plus de 500 jeunes',
    comments: [
      { id: 'c1', author: 'User1', text: 'Inspirant !' },
      { id: 'c2', author: 'User2', text: 'Bravo Amina.' },
    ],
  },
  {
    id: '2',
    name: 'Samir D.',
    specialty: 'Technologie',
    description: 'Grâce à un mentorat, Samir a décroché un poste chez Google.',
    avatar: 'https://randomuser.me/api/portraits/men/36.jpg',
    image: 'https://images.unsplash.com/photo-1516321310764-4d2517c112dd',
    date: '5 Avril 2023',
    lieu: 'Casablanca',
    impact: 'Embauché dans une multinationale',
    comments: [
      { id: 'c1', author: 'User3', text: 'Super histoire.' },
    ],
  },
  {
    id: '3',
    name: 'Lina R.',
    specialty: 'Design graphique',
    description: 'Lina a transformé sa passion pour le design en carrière...',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    videoId: 'nT-rU1rS5Tc',
    date: '28 Janvier 2022',
    lieu: 'Abidjan',
    impact: 'A lancé son propre studio',
    comments: [],
  },
];

export default function SuccessStories() {
  const [stories, setStories] = useState(initialStories);
  const [modalVisible, setModalVisible] = useState(false);
  const [newComments, setNewComments] = useState({});
  const [showComments, setShowComments] = useState({});
  const [allComments, setAllComments] = useState(
    initialStories.reduce((acc, story) => {
      acc[story.id] = story.comments || [];
      return acc;
    }, {})
  );
  const [width, setWidth] = useState(Dimensions.get('window').width);

  const flatListRef = useRef(null);
  const isMobile = width < 600;
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_700Bold,
  });

  useEffect(() => {
    const updateDimensions = () => {
      setWidth(Dimensions.get('window').width);
    };
    const subscription = Dimensions.addEventListener('change', updateDimensions);
    return () => subscription?.remove();
  }, []);

  useEffect(() => {
    console.log('Fonts loaded:', fontsLoaded);
    console.log('Platform:', Platform.OS);
    console.log('Width:', width);
    console.log('Stories loaded:', stories.length);
  }, [fontsLoaded, width, stories]);

  useEffect(() => {
    if (Platform.OS === 'web' && flatListRef.current && stories.length > 0) {
      flatListRef.current.scrollToEnd({ animated: false });
      console.log('Scrolled to end on web');
    }
  }, [stories]);

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontFamily: 'Poppins_400Regular' }}>
          Chargement des fonts... (Vérifie si @expo-google-fonts/poppins est installé)
        </Text>
      </View>
    );
  }

  const getDynamicStyles = () => ({
    cardWidth: isDesktop ? '85%' : isTablet ? '85%' : '95%',
    fontSizeTitle: isDesktop ? 26 : isTablet ? 22 : 20,
    fontSizeText: isDesktop ? 20 : isTablet ? 18 : 14,
    padding: isDesktop ? 20 : isTablet ? 15 : 10,
    avatarSize: isDesktop ? 60 : isTablet ? 50 : 40,
    mediaHeight: isDesktop ? 300 : isTablet ? 250 : 200,
    commentInputWidth: isDesktop ? '90%' : '80%',
    actionsSpacing: isDesktop ? 16 : 8,
  });

  const dynamicStyles = getDynamicStyles();

  const handleCreateStory = (story) => {
    const newId = (stories.length + 1).toString();
    const newStoryWithId = { ...story, id: newId };
    setStories([newStoryWithId, ...stories]);
    setAllComments((prev) => ({ ...prev, [newId]: [] }));
    console.log('Nouvelle story ajoutée:', newStoryWithId);
  };

  const toggleCommentSection = (id) => {
    setShowComments((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSendComment = (id) => {
    const commentText = newComments[id] || '';
    if (commentText) {
      const newComment = { id: `c${Date.now()}`, author: 'Moi', text: commentText };
      setAllComments((prev) => ({
        ...prev,
        [id]: [...(prev[id] || []), newComment],
      }));
      alert(`Commentaire ajouté pour l'histoire ${id}: ${commentText}`);
      setNewComments({ ...newComments, [id]: '' });
      console.log('Commentaire ajouté:', newComment);
    }
  };

  const handleShare = async (item) => {
    const title = `Histoire de succès : ${item.name} - ${item.specialty}`;
    const message = `${title}\n\n${item.description.substring(0, 100)}...\n\nImpact : ${item.impact}\nLieu : ${item.lieu}\nDate : ${item.date}\n\nDécouvrez plus sur notre app !`;
    let url = item.videoId ? `https://www.youtube.com/watch?v=${item.videoId}` : item.image || '';

    const shareContent = {
      message: `${message}\n${url ? `Contenu : ${url}` : ''}`,
      title,
      url,
    };

    try {
      if (Platform.OS === 'web' && navigator.share) {
        await navigator.share(shareContent);
      } else if (Platform.OS !== 'web') {
        const result = await Share.share(shareContent);
        if (result.action === Share.sharedAction) {
          console.log('Partagé avec succès !');
        } else if (result.action === Share.dismissedAction) {
          console.log('Partage annulé');
        }
      } else {
        Alert.alert('Partager', `Copiez ce lien pour partager : ${url}\n\n${message}`);
      }
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de partager : ' + error.message);
    }
  };

  const renderItem = ({ item }) => {
    const thumbnailUrl = item.videoId ? `https://img.youtube.com/vi/${item.videoId}/0.jpg` : item.image;
    const isVideo = !!item.videoId;
    const videoUrl = isVideo ? `https://www.youtube.com/watch?v=${item.videoId}` : null;
    const commentsList = allComments[item.id] || [];

    return (
      <Card
        style={[
          styles.card,
          { width: dynamicStyles.cardWidth, alignSelf: 'center' },
          Platform.OS === 'web' ? styles.cardHover : null,
        ]}
      >
        <View style={[styles.header, { padding: dynamicStyles.padding }]}>
          <Avatar.Image size={dynamicStyles.avatarSize} source={{ uri: item.avatar }} />
          <View style={styles.headerText}>
            <Text style={[styles.title, { fontSize: dynamicStyles.fontSizeTitle, fontFamily: 'Poppins_700Bold' }]}>{item.name}</Text>
            <Text style={[styles.subtitle, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>{item.specialty}</Text>
          </View>
        </View>
        <Card.Content style={{ padding: dynamicStyles.padding }}>
          <Paragraph style={[styles.description, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>{item.description}</Paragraph>
          <Text style={[styles.metaText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>📍 {item.lieu} | 📅 {item.date}</Text>
          <Text style={[styles.metaText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>🌟 Impact: {item.impact}</Text>
          {thumbnailUrl && (
            <TouchableOpacity
              onPress={() => isVideo && Linking.openURL(videoUrl)}
              style={styles.mediaContainer}
            >
              <Image
                source={{ uri: thumbnailUrl }}
                style={[styles.mediaThumbnail, { height: dynamicStyles.mediaHeight }]}
              />
              {isVideo && (
                <Text style={[styles.videoText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_700Bold' }]}>▶ Voir la vidéo</Text>
              )}
            </TouchableOpacity>
          )}
        </Card.Content>
        <View style={[styles.actionsContainer, { padding: dynamicStyles.padding / 2 }]}>
          <View style={[styles.actions, { flexWrap: 'wrap' }]}>
            <TouchableOpacity
              style={[styles.actionButton, { marginRight: dynamicStyles.actionsSpacing, maxWidth: '33%' }]}
              onPress={() => alert(`Liker l'histoire de ${item.name}`)}
              accessibilityLabel={`Liker l'histoire de ${item.name} avec 12 likes`}
            >
              <Text style={[styles.countText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>12</Text>
              <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Like</Text>
              <FontAwesome name="heart" size={isDesktop ? 24 : 20} color="#0077B5" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, { marginRight: dynamicStyles.actionsSpacing, maxWidth: '33%' }]}
              onPress={() => toggleCommentSection(item.id)}
              accessibilityLabel={`Commenter l'histoire de ${item.name} avec ${commentsList.length} commentaires`}
            >
              <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Comment</Text>
              <Text style={[styles.countText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>{commentsList.length}</Text>
              <FontAwesome name="comment" size={isDesktop ? 24 : 20} color="#0077B5" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, { maxWidth: '33%' }]}
              onPress={() => handleShare(item)}
              accessibilityLabel={`Partager l'histoire de ${item.name} avec 5 partages`}
            >
              <FontAwesome name="share" size={isDesktop ? 24 : 20} color="#0077B5" />
              <Text style={[styles.actionText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}>Share</Text>
              <Text style={[styles.countText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>5</Text>
            </TouchableOpacity>
          </View>
        </View>
        {showComments[item.id] && (
          <View style={[styles.commentSection, { padding: dynamicStyles.padding }]}>
            <ScrollView style={{ maxHeight: 150, marginBottom: 10 }}>
              {commentsList.map((comment) => (
                <View key={comment.id} style={styles.commentItem}>
                  <Text style={[styles.commentAuthor, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_700Bold' }]}>{comment.author}:</Text>
                  <Text style={[styles.commentText, { fontSize: dynamicStyles.fontSizeText - 2, fontFamily: 'Poppins_400Regular' }]}>{comment.text}</Text>
                </View>
              ))}
            </ScrollView>
            <View style={[styles.commentInputContainer, { width: dynamicStyles.commentInputWidth }]}>
              <TextInput
                style={[styles.commentInput, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular' }]}
                placeholder="Écrivez un commentaire..."
                value={newComments[item.id] || ''}
                onChangeText={(text) => setNewComments({ ...newComments, [id]: text })}
              />
              <TouchableOpacity style={styles.sendButton} onPress={() => handleSendComment(item.id)}>
                <FontAwesome name="arrow-right" size={18} color="#0077B5" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Card>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, marginVertical: 10, backgroundColor: '#f0f2f5' }}>
      <View style={{
        flex: 1,
        flexDirection: isDesktop ? 'row' : 'column',
        justifyContent: 'flex-start',
        alignItems: 'stretch',
        margin: 0,
        padding: 0,
      }}>
        {isDesktop && (
          <View style={[styles.sidebar, { width: '19%', flex: 1, flexGrow: 1, margin: 0, padding: 0, alignSelf: 'stretch', height: '100%' }]}>
            <Profilperson />
            <NotificationAccueil style={{ flex: 1, flexGrow: 1, width: '100%', height: '100%', margin: 0, padding: 0 }} />
          </View>
        )}
        <View style={{ width: isDesktop ? '60%' : undefined, flex: isDesktop ? undefined : 1, margin: 0, padding: 0 }}>
          <Header utiliserBoutonCreer={true} onCreatePress={() => setModalVisible(true)} />
          <Text style={[styles.header, { fontSize: dynamicStyles.fontSizeTitle + 4, fontFamily: 'Poppins_700Bold', padding: dynamicStyles.padding }]}>Histoires de Réussite</Text>
          <FlatList
            ref={flatListRef}
            data={stories}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            inverted={Platform.OS === 'web'}
            contentContainerStyle={[styles.list, { paddingHorizontal: dynamicStyles.padding }]}
            key={isDesktop ? 'desktop' : isTablet ? 'tablet' : 'mobile'}
          />
          <CreateStoryForm
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
            onSubmit={handleCreateStory}
          />
        </View>
        {isDesktop && (
          <View style={[styles.sidebar, { width: '19%', flexDirection: 'column', margin: 0, padding: 0, alignSelf: 'stretch', height: '100%' }]}>
            <View style={{ flex: 0.6 }}>
              <ProfilAccueil />
            </View>
            <View style={{ flex: 0.4 }}>
              <NousContacterAccueil />
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    borderWidth: 1,
    borderColor: '#e4e6eb',
  },
  cardHover: {
    transitionDuration: '200ms',
    ':hover': {
      transform: [{ scale: 1.02 }],
      shadowOpacity: 0.2,
    },
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerText: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontWeight: '600',
    color: '#181818',
  },
  subtitle: {
    color: '#666',
  },
  description: {
    marginBottom: 12,
    color: '#333',
    lineHeight: 20,
  },
  metaText: {
    color: '#666',
    marginTop: 4,
  },
  mediaContainer: {
    marginTop: 12,
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
  },
  mediaThumbnail: {
    width: '100%',
    borderRadius: 8,
  },
  videoText: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.6)',
    color: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  actionsContainer: {
    overflow: 'hidden',
    borderTopWidth: 1,
    borderTopColor: '#e4e6eb',
    marginTop: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    flexWrap: 'wrap',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  actionText: {
    marginLeft: 6,
    marginRight: 6,
    color: '#666',
    fontWeight: '500',
  },
  countText: {
    marginRight: 6,
    color: '#666',
  },
  sidebar: {
    backgroundColor: '#f6f7f9',
    borderColor: '#e4e6eb',
    borderWidth: 1,
  },
  header: {
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
    color: '#181818',
  },
  list: {
    paddingBottom: 10,
  },
  commentSection: {
    borderTopWidth: 1,
    borderTopColor: '#e4e6eb',
    marginTop: 10,
    alignItems: 'center',
  },
  commentItem: {
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e4e6eb',
  },
  commentAuthor: {
    color: '#0077B5',
  },
  commentText: {
    color: '#333',
  },
  commentInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f6f7f9',
    borderRadius: 50,
    paddingHorizontal: 15,
    marginBottom: 10,
    elevation: 1,
    alignSelf: 'center',
  },
  commentInput: {
    flex: 1,
    color: '#333',
  },
  sendButton: {
    padding: 10,
    backgroundColor: '#e4e6eb',
    borderRadius: 50,
    marginLeft: 10,
  },
});