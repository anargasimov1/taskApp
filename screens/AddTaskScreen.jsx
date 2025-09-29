import { useState, useContext } from "react";
import { View, StyleSheet } from "react-native";
import { TextInput, Button } from "react-native-paper";
import { TaskContext } from '../contex/taskContext';


export const AddTaskScreen = ({ navigation }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");


  const { addTask } = useContext(TaskContext);

  const handleSave = () => {
    if (title.trim() === "") {
      alert("Please enter a task title.");
      return
    }
    const newTask = { title, description: desc, date, location, status: "In Progress" };
    addTask(newTask);
    navigation.goBack();

  }


  return (
    <View style={styles.container}>
      <TextInput
        label="Task Title"
        mode="outlined"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        label="Description"
        mode="outlined"
        multiline
        style={styles.input}
        value={desc}
        onChangeText={setDesc}
      />
      <TextInput
        label="Date & Time"
        mode="outlined"
        style={styles.input}
        value={date}
        onChangeText={setDate}
      />
      <TextInput
        label="Location"
        mode="outlined"
        style={styles.input}
        value={location}
        onChangeText={setLocation}
      />

      <Button
        mode="contained"
        style={styles.button}
        onPress={handleSave}
      >
        Save Task
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff"
  },
  input: {
    marginBottom: 12
  },
  button: {
    marginTop: 16,
    borderRadius: 8
  },
});
