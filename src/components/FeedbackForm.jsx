import React, { useState } from 'react'

const FeedbackForm = ({onNewFeedback}) => {
    const [author, setAuthor] = useState('');
    const [text, setText] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/feedback', {
                method: 'POST',
                headers: {'Content-type': 'application/json'},
                body: JSON.stringify({author: text}),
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
        placeholder='Your name (Optional)'
        />
        <textarea 
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder='Your feedback'
        required
        />
        <button type='submit'>Submit Feedback</button>
        
    </form>
    </div>
  );
};

export default FeedbackForm
