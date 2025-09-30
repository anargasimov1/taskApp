import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Card, Text, Button } from "react-native-paper";
import { useContext, useState } from "react";
import { TaskContext } from '../contex/taskContext';
import { Ionicons } from "@expo/vector-icons";


export const TaskDetailScreen = ({ navigation, route }) => {


    const { deleteTask, findTaskById } = useContext(TaskContext);
    const { id } = route.params;
    const task = findTaskById(id);

    console.log(task);

    return (
        <View style={styles.container}>
            <Card style={styles.card}>
                <Card.Content>
                    <Text variant="titleLarge">{task.title}</Text>
                    <Text variant="bodyMedium">{task.description}</Text>
                    <Text variant="bodySmall">Date: {task.date}</Text>
                    <Text variant="bodySmall">Location: {task.location}</Text>
                    <Text variant="bodySmall">Status: {task.status} </Text>
                </Card.Content>
                <TouchableOpacity onPress={() => deleteTask(887635)}>
                    <Ionicons name="trash" size={30} color="red" style={{ position: 'absolute', bottom:90, right: -5 }} />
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
        marginTop: 2,
        borderRadius: 8
    },
});
