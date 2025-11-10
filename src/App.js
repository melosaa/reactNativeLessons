import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import news_data from './news_data.json';
function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View>
          <Text>App</Text>
          <FlatList
            data={news_data}
            renderItem={({ item }) => <Text>{item.title}</Text>}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
