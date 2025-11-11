import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from './NewsCard.style';

const NewsCard = ({ news }) => {
  console.log(news.imageUrl);

  return (
    <View style={styles.container}>
      <Image style={styles.image} source={{ uri: news.imageUrl }} />
      <View style={styles.inner_container}></View>
      <Text style={styles.title}>{news.title}</Text>
      <Text style={styles.description}>{news.description}</Text>
      <Text style={styles.author}>{news.author}</Text>
    </View>
  );
};
export default NewsCard;
