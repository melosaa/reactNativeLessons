import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from './NewsCard.style';
const newsCard = props => {
  return (
    <View style={styles.container}>
      <Image style={styles.image} />
      <Text style={styles.title}></Text>
      <Text style={styles.description}></Text>
    </View>
  );
};
export default newsCard;
