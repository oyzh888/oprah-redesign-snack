import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet, ActivityIndicator, View, Text } from 'react-native';
import { WebView } from 'react-native-webview';

const TARGET_URL = 'https://report-skill-demos.pages.dev/oprah-redesign';

export default function App() {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#080c12" />
      <WebView
        source={{ uri: TARGET_URL }}
        style={styles.web}
        originWhitelist={["*"]}
        javaScriptEnabled
        domStorageEnabled
        startInLoadingState
        allowsInlineMediaPlayback
        setSupportMultipleWindows={false}
        renderLoading={() => (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color="#f5c542" />
            <Text style={styles.loadingText}>Loading Oprah…</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#080c12' },
  web: { flex: 1, backgroundColor: '#080c12' },
  loading: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#080c12',
  },
  loadingText: { color: '#e8e6e3', marginTop: 12, fontSize: 14 },
});
