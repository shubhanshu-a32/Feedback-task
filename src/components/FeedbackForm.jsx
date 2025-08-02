import React, { useState } from 'react'

const FeedbackForm = ({onNewFeedback}) => {
    const [author, setAuthor] = useState('');
    const [text, setText] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('https://feedback-backend-task-zyc3.onrender.com/api/feedback', {
                method: 'POST',
                headers: {'Content-type': 'application/json'},
                body: JSON.stringify({author, text}),
            });
            const newFeedback = await response.json();
            onNewFeedback(newFeedback);
            setAuthor('');
            setText('');
        } catch(error) {
            console.error('Failed to submit feedback:', error);
        } 
    };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h3>Submit your feedback</h3>
        <input
        type='text'
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder='Your name'
        />
        <textarea 
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder='Your feedback'
        required
        />
        <button className='button' type='submit'>Submit Feedback</button>
        
    </form>
    </div>
  );
};

export default FeedbackForm
