import React from 'react';
import { Link } from 'react-router-dom';

function TaskList({ tasks }) {
  return (
    <div>
        <h2>Task List</h2>
          <ul>
            {tasks.map(task => (
              <li key={task.id}>
                <Link to={`/tasks/${task.id}`}>{task.name}</Link>
              </li>
            ))}
        </ul>
    </div>
    );
}

    export default TaskList;