import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FaStar } from 'react-icons/fa';

export default function Reviews() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [reviews, setReviews] = useState([
    { 
      name: 'Sarah M.', 
      rating: 5, 
      text: 'DeadlineGuard saved my semester! I finally stopped missing deadlines. The dashboard is so clean and easy to use.' 
    },
    { 
      name: 'John D.', 
      rating: 4, 
      text: 'Great web app! The mobile browser version works flawlessly on my phone. I would love to see a native Android app in the future though.' 
    },
    { 
      name: 'Emily R.', 
      rating: 5, 
      text: 'The Focus Mode and automated email reminders are absolute game changers. Highly recommended for any student!' 
    },
    { 
      name: 'Tanvir H.', 
      rating: 5, 
      text: 'Clean UI, fast performance, and the OTP login feels very secure. Best academic tracker I have used so far.' 
    },
  ]);
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) return toast.error('Please select a star rating!');
    if (!comment) return toast.error('Please write a review!');
    setReviews([{ name: 'You', rating, text: comment }, ...reviews]);
    setComment('');
    setRating(0);
    toast.success('Thank you for your review!');
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Student Reviews ⭐</h1>
      <p className="page-subtitle">See what others are saying, or leave your own review.</p>

      {/* Leave a Review Form */}
      <div style={{ background: 'white', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '40px' }}>
        <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '15px', color: '#0f172a' }}>Leave a Review</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          {/* Star Rating */}
          <div style={{ display: 'flex', gap: '5px' }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar 
                key={star} 
                size={30} 
                style={{ cursor: 'pointer', transition: '0.2s' }} 
                color={(hover || rating) >= star ? '#f59e0b' : '#e2e8f0'} 
                onMouseEnter={() => setHover(star)} 
                onMouseLeave={() => setHover(0)} 
                onClick={() => setRating(star)} 
              />
            ))}
          </div>

          {/* Comment Textarea */}
          <textarea 
            placeholder="Tell us about your experience..." 
            value={comment} 
            onChange={(e) => setComment(e.target.value)} 
            rows="3" 
            style={{ padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', resize: 'vertical', fontSize: '14px', outline: 'none' }}
          ></textarea>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="btn-primary" 
            style={{ padding: '12px 24px', alignSelf: 'flex-start' }}
          >
            Submit Review
          </button>
        </form>
      </div>

      {/* Reviews List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {reviews.map((rev, i) => (
          <div 
            key={i} 
            style={{ 
              background: 'white', 
              padding: '20px', 
              borderRadius: '12px', 
              border: '1px solid #e2e8f0',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <strong style={{ fontSize: '15px', color: '#0f172a' }}>{rev.name}</strong>
              <div style={{ display: 'flex', color: '#f59e0b', gap: '2px' }}>
                {[...Array(5)].map((_, j) => (
                  <FaStar key={j} color={j < rev.rating ? '#f59e0b' : '#e2e8f0'} size={16} />
                ))}
              </div>
            </div>
            <p style={{ color: '#475569', fontSize: '14px', lineHeight: '1.6' }}>{rev.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}