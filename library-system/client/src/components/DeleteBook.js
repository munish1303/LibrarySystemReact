import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`/books/${id}`)
      .then(res => setBook(res.data))
      .catch(() => setError('Failed to load book details.'));
  }, [id]);

  const handleDelete = () => {
    axios.delete(`/books/${id}`)
      .then(() => navigate('/'))
      .catch(err => setError(err.response?.data?.error || 'Failed to delete book.'));
  };

  if (error) return <p className="msg-error">{error}</p>;
  if (!book) return <p>Loading...</p>;

  return (
    <div>
      <div className="delete-card">
        <h2>Delete Book</h2>
        <p>Are you sure you want to delete this book?</p>
        <div className="book-info">
          <div><span>Title:</span> {book.title}</div>
          <div><span>Author:</span> {book.author}</div>
          <div><span>Year:</span> {book.year}</div>
        </div>
        <button className="btn-danger" onClick={handleDelete}>Yes, Delete</button>
        <button onClick={() => navigate('/')}>Cancel</button>
      </div>
    </div>
  );
}

export default DeleteBook;
