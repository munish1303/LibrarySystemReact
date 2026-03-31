import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { IconTrash, IconArrowLeft, IconAlert } from '../icons';

function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook]         = useState(null);
  const [error, setError]       = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    axios.get(`/books/${id}`)
      .then(res => setBook(res.data))
      .catch(() => setError('Failed to load book details.'));
  }, [id]);

  const handleDelete = () => {
    setDeleting(true);
    axios.delete(`/books/${id}`)
      .then(() => navigate('/'))
      .catch(err => {
        setError(err.response?.data?.error || 'Failed to delete book.');
        setDeleting(false);
      });
  };

  if (error) return (
    <div className="page fade-in">
      <div className="alert alert-error"><IconAlert size={15} /> {error}</div>
    </div>
  );

  if (!book) return (
    <div className="page">
      <div className="loading-state"><div className="spinner" /><p>Loading book details...</p></div>
    </div>
  );

  return (
    <div className="page fade-in">
      <div className="page-header">
        <h2>Delete Book</h2>
        <p>Please review before confirming this action</p>
      </div>

      <div className="delete-card">
        <div className="delete-card-accent" />

        <div className="delete-icon-ring">
          <IconTrash size={24} />
        </div>

        <h2>Confirm Deletion</h2>
        <p className="sub">
          This will permanently remove the book from your library. This action cannot be undone.
        </p>

        <div className="detail-box">
          <div className="detail-row">
            <span className="dl">Title</span>
            <span className="dv">{book.title}</span>
          </div>
          <div className="detail-row">
            <span className="dl">Author</span>
            <span className="dv">{book.author}</span>
          </div>
          <div className="detail-row">
            <span className="dl">Year</span>
            <span className="dv">{book.year}</span>
          </div>
        </div>

        <div className="btn-row">
          <button className="btn-danger" onClick={handleDelete} disabled={deleting}>
            <IconTrash size={15} />
            {deleting ? 'Deleting...' : 'Delete Book'}
          </button>
          <button className="btn-ghost" onClick={() => navigate('/')}>
            <IconArrowLeft size={15} />
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteBook;
