import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Card, Text, Button } from "react-native-paper";
import { useContext } from "react";
import { TaskContext } from '../contex/taskContext';
import { Ionicons } from "@expo/vector-icons";


export const TaskDetailScreen = ({ navigation, route }) => {

    const { deleteTask, tasks } = useContext(TaskContext);
    const { id } = route.params;

    return (
        <View style={styles.container}>
            <Card style={styles.card}>
                <Card.Content>
                    <Text variant="titleLarge">{tasks[0].title}</Text>
                    <Text variant="bodyMedium">{tasks[0].desc}</Text>
                    <Text variant="bodySmall">Date: {tasks[0].date}</Text>
                    <Text variant="bodySmall">Location: {tasks[0].location}</Text>
                    <Text variant="bodySmall">Status: {tasks[0].status}</Text>
                </Card.Content>
                <TouchableOpacity onPress={deleteTask(id)}>
                    <Ionicons name="trash" size={30} color="red" style={{ position: 'absolute', top: 10, right: 10 }} />
                </TouchableOpacity>
            </Card>

            <Button
                mode="contained"
                style={styles.button}
                onPress={() => navigation.goBack()}
            >
                Back
            </Button>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#f9f9f9"
    },
    card: {
        padding: 16,
        borderRadius: 12
    },
    button: {
        marginTop: 20,
        borderRadius: 8
    },
});
