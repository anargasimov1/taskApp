import { View, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { Button, Card, Text, TextInput } from "react-native-paper";
import { useState, useContext } from "react";
import { TaskContext } from "../contex/taskContext";

export const TaskListScreen = ({ navigation }) => {

    const { tasks } = useContext(TaskContext);
    const [query, setQuery] = useState("");

    const filteredTasks = tasks.filter(task => task.title.toLowerCase().includes(query.toLowerCase()));

    return (
        <View style={styles.container}>

            <TextInput
                mode="outlined"
                placeholder="Search tasks..."
                value={query}
                onChangeText={setQuery}
                left={<TextInput.Icon icon="magnify" />}
                style={styles.input}
            />

            <Button
                mode="outlined"
                style={styles.addButton}
                onPress={() => navigation.navigate("AddTask")}
            >
                Add Task
            </Button>


            <FlatList
                data={filteredTasks}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => navigation.navigate("Detail", { id: item.id })}>
                        <Card
                            style={styles.card}

                        >
                            <Card.Content>
                                <Text style={styles.title} variant="headlineSmall">{item.title}</Text>
                                <Text style={styles.date} variant="bodySmall">{item.date}</Text>
                                <Text style={styles.status} variant="bodySmall">Status: {item.status}</Text>
                            </Card.Content>

                        </Card>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#f9f9f9"
    },
    addButton: {
        marginBottom: 16,
        borderRadius: 8
    },
    card: {
        marginBottom: 12,
        borderRadius: 12,
        elevation: 5
    },
    title: {
        fontFamily: "Bold"
    },
    date: {
        fontFamily: "Regular"
    },
    status: {
        fontFamily: "Italic"
    },
    button: {
        width: '30%',
        alignSelf: 'flex-end',
        marginTop: 10,
        borderRadius: 8
    },
    input: {
        borderRadius: 25,
        height: 45,
        marginBottom: 16
    },
});
