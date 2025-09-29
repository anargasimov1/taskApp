import { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// create context
export const TaskContext = createContext();

// Helper: generate unique key
const generateTaskKey = () => Math.floor(100000 + Math.random() * 900000).toString();

// Provider
export const TaskProvider = ({ children }) => {
    const [tasks, setTasks] = useState([]);

    // get tasks from AsyncStorage
    useEffect(() => {
        const loadTasks = async () => {
            const saved = await AsyncStorage.getItem("tasks");
            if (saved) setTasks(JSON.parse(saved));
        };
        loadTasks();
    }, []);

    // add task
    const addTask = async (task) => {
        const newTask = { id: generateTaskKey(), ...task };
        setTasks(prevTasks => {
            const updated = [...prevTasks, newTask];
            AsyncStorage.setItem("tasks", JSON.stringify(updated)); // burada problem yoxdur
            return updated;
        });
    };


    // delete task
    const deleteTask = async (id) => {
        setTasks(prevTasks => {
            const updated = prevTasks.filter(task => task.id !== id);
            AsyncStorage.setItem("tasks", JSON.stringify(updated));
            return updated;
        });
    };

    return (
        <TaskContext.Provider value={{ tasks, addTask, deleteTask }}>
            {children}
        </TaskContext.Provider>
    );
};
