import logo from './logo.svg';
import './App.css';
import GoalList from './components/GoalList';
import NewGoal from './components/NewGoal';
import { useState } from 'react';

function App() {
  const [courseGoals, setCourseGoals] = useState([
    {id: 'cg1', text: 'Test Item A'},
    {id: 'cg2', text: 'Test Item B'},
    {id: 'cg3', text: 'Test Item C'}
  ])

  const addNewGoalHander = (newGoal) => {
    setCourseGoals(prevCourseGoals => prevCourseGoals.concat(newGoal))
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Editing <code>src/App.js</code> and save to reload.
        </p>
        <NewGoal onAddNewGoal={addNewGoalHander}/>
        <GoalList goals={courseGoals} />
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
