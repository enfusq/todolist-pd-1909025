import { useState } from 'react'
import './App.css'

let nextId = 0;

function App() {
	const [task, setTask] = useState("");
	const [tasks, setTasks] = useState([]);

	return (
		<>
			<h1>Todo List</h1>
			<input type="text" placeholder='What needs to be done?' value={task} onChange={e => setTask(e.target.value)}/>
			<button onClick={() => {
				setTasks(
					[
						{id: nextId++, task: task},
						...tasks
					]
				)
			}}>Add</button>

			{tasks.length == 0 ? <p>No tasks yet - add one above!</p> :
				<ul>
					{tasks.map(task => (
						<li key={task.id}>
							<p>{task.task}</p>
							<button onClick={() => {
								setTasks(tasks.filter(t => t.id !== task.id))
							}}>X</button>
						</li>
					))}
				</ul>
			}
			
	    </>
 	)
}

export default App
