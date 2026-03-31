import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', author: '', year: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`/books/${id}`)
      .then(res => setForm({ title: res.data.title, author: res.data.author, year: res.data.year }))
      .catch(() => setError('Failed to load book details.'));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!form.title || !form.author || !form.year) {
      setError('All fields are required.');
      return;
    }
    axios.put(`/books/${id}`, form)
      .then(() => {
        setSuccess('Book updated successfully!');
        setTimeout(() => navigate('/'), 1200);
      })
      .catch(err => setError(err.response?.data?.error || 'Failed to update book.'));
  };

  return (
    <div>
      <h2>Edit Book</h2>
      {success && <p className="msg-success">{success}</p>}
      {error && <p className="msg-error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Author</label>
          <input
            type="text"
            name="author"
            value={form.author}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Year</label>
          <input
            type="number"
            name="year"
            value={form.year}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Update Book</button>
      </form>
    </div>
  );
}

export default EditBook;
