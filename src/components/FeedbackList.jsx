import React from 'react'

const FeedbackList = ({feedback}) => {
  return (
    <div>
        <h2>Feedback</h2>
        {feedback.length > 0 ? (
            <ul>
                {feedback.map((item) => (
                <li key={item._id}>
                    <strong>{item.author || 'Anonymous'}</strong> : {item.text}
                </li>
            ))}
                </ul>
        ) : (
            <p>No feedback yet. Be the first to leave a message!</p>
        )}
    </div>
  );
};

export default FeedbackList;