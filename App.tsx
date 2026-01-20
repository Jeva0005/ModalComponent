import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, View, Pressable, Modal, } from "react-native";

export default function App() {
  const [modalVisible, setModalVisible] = useState<boolean>(false);

  return (
    <View
    style={styles.centeredView}>
      <Modal
        animationType="fade"
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
        }}
      >
        <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style= {styles.modalText}>This is a modal view</Text>
          <Pressable
          onPress={() => setModalVisible(false)}
          style={styles.button}>
            <Text style= {styles.textStyle}>Close modal view</Text>
          </Pressable>
          <StatusBar style="auto" />
        </View>
        </View>
      </Modal>
      <Pressable
      onPress={() => setModalVisible(true)}
      style={styles.button}>
        <Text>Show modal message</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    backgroundColor: "#790e0e",
    alignItems: "center",
    justifyContent: "center",
  },
  modalView: {
    margin: 18,
    backgroundColor: 'blue',
    padding: 55,
    alignItems: 'center',
    justifyContent: 'center'
  },
  modalText: {
    marginBottom: 24,
    color: 'red'
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center'
  },
  button: {
    borderRadius: 18,
    padding: 8,
    backgroundColor: 'grey'
  }
});
