import React, { useState } from 'react'

const GeminiQuery = () => {
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [answer, setAnswer] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setAnswer('');
        try {
            const response = await fetch('https://feedback-backend-task-zyc3.onrender.com/api/gemini-query', {
                method: 'POST',
                headers: {'Content-type': 'application/json'},
                body: JSON.stringify({prompt}),
            });
            const data = await response.json();
            setAnswer(data.answer);
        } catch(error) {
            console.error('Error fetching from Gemini API:', error); 
            setAnswer('An error occurred. Please try again');
        } finally {
            setLoading(false);
        }
    }

  return (
    <div>
        <h2>Ask Gemini a Question</h2>
        <form onSubmit={handleSubmit}>
            <input 
            type='text'
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder='e.g., What is Feedback'
            />
            <button type='submit' disabled={loading || !prompt}>
                {loading ? 'Thinking...' : 'Get Answer'}
            </button>
            </form>
            {answer && (
                <div className='answer-container'>
                    <p>{answer}</p>
                </div>
            )}
    </div>
  );
};

export default GeminiQuery
