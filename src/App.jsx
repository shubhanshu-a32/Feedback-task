import { React ,useState, useEffect } from 'react'
import './App.css'
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
import GeminiQuery from './components/GeminiQuery';

function App() {
  const [feedback, setFeedback] = useState([]);

  useEffect(() => {
    fetchFeedback();
  }, []);
  
  const fetchFeedback = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/feedback');
      const data = await response.json();
      setFeedback(data);
    } catch(error) {
      console.log('Failed to fetch feedback:', error);
    }
  };

  const handleNewFeedback = (newFeedback) => {
    setFeedback([newFeedback, ...feedback]);
  };

  return (
   <div className='App'>
    <header className='App-header'>
      <h1>Feedback Tracker Tash</h1>
      <p>A Simple Feedback Tracker and LLM Interface</p>
    </header>
    <main>
      <section className='feedback-section'>
        <FeedbackForm onNewFeedback={handleNewFeedback} />
        <FeedbackList feedback={feedback} />
      </section>
      <section className='llm-section'>
        <GeminiQuery />
      </section>
    </main>
   </div>
  )
}

export default App
