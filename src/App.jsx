import React, { useState } from "react";
import styled from "styled-components";

const Container = styled.div`
  width: 400px;
  margin: 50px auto;
  text-align: center;
  font-family: Arial;
`;

const Title = styled.h1`
  color: #333;
`;

const Input = styled.input`
  padding: 10px;
  width: 70%;
  margin-right: 10px;
`;

const Button = styled.button`
  padding: 10px 15px;
  background: blue;
  color: white;
  border: none;
  cursor: pointer;

  &:hover {
    background: darkblue;
  }
`;

const Task = styled.div`
  background: ${(props) => (props.completed ? "#d4edda" : "#f4f4f4")};
  padding: 10px;
  margin-top: 10px;
  display: flex;
  justify-content: space-between;
  cursor: pointer;
`;

const DeleteButton = styled.button`
  background: red;
  color: white;
  border: none;
  padding: 5px 10px;
`;

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;

    setTasks([...tasks, { text: input, completed: false }]);
    setInput("");
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <Container>
      <Title>Task Manager</Title>

      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task..."
      />

      <Button onClick={addTask}>Add</Button>

      {tasks.map((task, index) => (
        <Task
          key={index}
          completed={task.completed}
          onClick={() => toggleTask(index)}
        >
          {task.text}
          <DeleteButton onClick={() => deleteTask(index)}>
            Delete
          </DeleteButton>
        </Task>
      ))}
    </Container>
  );
}

export default App;