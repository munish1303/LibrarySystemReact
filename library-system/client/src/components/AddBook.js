import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { IconBook, IconUser, IconCalendar, IconPlus, IconArrowLeft, IconAlert } from '../icons';

function AddBook() {
  const [form, setForm]     = useState({ title: '', author: '', year: '' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.title.trim() || !form.author.trim() || !form.year) {
      setError('All fields are required.');
      return;
    }
    setLoading(true);
    axios.post('/books', form)
      .then(() => navigate('/'))
      .catch(err => {
        setError(err.response?.data?.error || 'Failed to add book. Please try again.');
        setLoading(false);
      });
  };

  return (
    <div className="page fade-in">
      <div className="page-header">
        <h2>Add New Book</h2>
        <p>Enter the details below to add a book to your collection</p>
      </div>

      <div className="form-card">
        <div className="form-card-accent" />

        {error && (
          <div className="alert alert-error">
            <IconAlert size={15} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Book Title</label>
            <div className="input-wrap">
              <span className="input-icon"><IconBook size={15} /></span>
              <input
                className="form-input"
                type="text"
                name="title"
                placeholder="e.g. The Pragmatic Programmer"
                value={form.title}
                onChange={handleChange}
                autoFocus
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Author</label>
            <div className="input-wrap">
              <span className="input-icon"><IconUser size={15} /></span>
              <input
                className="form-input"
                type="text"
                name="author"
                placeholder="e.g. Andrew Hunt"
                value={form.author}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Publication Year</label>
            <div className="input-wrap">
              <span className="input-icon"><IconCalendar size={15} /></span>
              <input
                className="form-input"
                type="number"
                name="year"
                placeholder="e.g. 2023"
                value={form.year}
                onChange={handleChange}
                min="1000"
                max="2099"
              />
            </div>
          </div>

          <div className="btn-row">
            <button type="submit" className="btn-primary" disabled={loading}>
              <IconPlus size={15} />
              {loading ? 'Adding...' : 'Add Book'}
            </button>
            <button type="button" className="btn-ghost" onClick={() => navigate('/')}>
              <IconArrowLeft size={15} />
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBook;
