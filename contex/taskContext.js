import { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// create context
export const TaskContext = createContext();

// Helper: generate unique key
const generateTaskKey = () => Math.floor(100000 + Math.random() * 900000).toString();

// Provider
export const TaskProvider = ({ children }) => {
    const [tasks, setTasks] = useState([]);
    const [dateTime, setDateTime] = useState('');



    useEffect(() => {


        updateTime(); //first call
        const timer = setInterval(updateTime, 60000); // update every minute

        return () => clearInterval(timer); // if component unmounts, clear interval
    }, []);


    // get tasks from AsyncStorage
    useEffect(() => {
        const loadTasks = async () => {
            const saved = await AsyncStorage.getItem("tasks");
            if (saved) setTasks(JSON.parse(saved));
        };
        loadTasks();
    }, []);

    const updateTime = () => {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');

        // Format: "dd/mm/yyyy hh:mm"
        const formatted = `${day}/${month}/${year} ${hours}:${minutes}`;
        setDateTime(formatted);
    };

    // add task
    const addTask = async (task) => {
        const newTask = { id: generateTaskKey(), date: dateTime, ...task };
        setTasks(prevTasks => {
            const updated = [...prevTasks, newTask];
            AsyncStorage.setItem("tasks", JSON.stringify(updated));
            return updated;
        });
    };


    // delete task
    const deleteTask = async (id) => {
        setTasks(prevTasks => {
            const updated = prevTasks.filter(task => task.id != id); // in here have type problem with id beacause id is string but task.id is number
            AsyncStorage.setItem("tasks", JSON.stringify(updated));
            console.log("Deleted task with id:", id, updated);
            return updated;
        });
    };

    const findTaskById = (id) => {
        return tasks.find(task => task.id === id);
    }

    return (
        <TaskContext.Provider value={{ tasks, addTask, deleteTask, findTaskById }}>
            {children}
        </TaskContext.Provider>
    );
};
