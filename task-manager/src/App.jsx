    import React from 'react';
    import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
    import TaskList from './components/TaskList';
    import TaskDetail from './components/TaskDetail';

    const tasks = [
      { id: 1, name: 'Learn React Hooks', description: 'Understand useState, useEffect, etc.' },
      { id: 2, name: 'Build a To-Do App', description: 'Apply learned concepts to a practical project.' },
      { id: 3, name: 'Explore React Router', description: 'Learn about navigation and routing in React applications.' },
    ];

    function App() {
      return (
        <Router>
          <Routes>
            <Route path="/" element={<TaskList tasks={tasks} />} />
            <Route path="/tasks/:id" element={<TaskDetail tasks={tasks} />} />
          </Routes>
        </Router>
      );
    }

    export default App;