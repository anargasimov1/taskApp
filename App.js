import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TaskListScreen } from './screens/TaskListScreen';
import { AddTaskScreen } from './screens/AddTaskScreen';
import { TaskDetailScreen } from './screens/TaskDetailScreen';
import { Provider as PaperProvider } from 'react-native-paper';
import { TaskProvider } from './contex/taskContext';

const Stack = createNativeStackNavigator();

export default function App() {

  return (

    <TaskProvider>
      <PaperProvider>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name="TaskList" component={TaskListScreen} />
            <Stack.Screen name="AddTask" component={AddTaskScreen} />
            <Stack.Screen name="Detail" component={TaskDetailScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </TaskProvider>

  );
}

