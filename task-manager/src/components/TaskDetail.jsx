    import React from 'react';
    import { useParams } from 'react-router-dom';

    function TaskDetail({ tasks }) {
      const { id } = useParams();
      const task = tasks.find(t => t.id === parseInt(id));

      if (!task) {
        return <div>Task not found!</div>;
      }

      return (
        <div>
          <h2>Task Detail</h2>
          <h3>{task.name}</h3>
          <p>{task.description}</p>
        </div>
      );
    }

    export default TaskDetail;