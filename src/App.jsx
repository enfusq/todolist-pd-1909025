import { useState } from 'react'
import './App.css'

function App() {
	const [tasks, setTasks] = useState([]);

	return (
		<>
			<h1>Todo List</h1>
			<input type="text" placeholder='What needs to be done?'/>
			<button onClick={}>Add</button>
	    </>
 	)
}

export default App
