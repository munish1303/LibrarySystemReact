import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { IconBook, IconUser, IconCalendar, IconSave, IconArrowLeft, IconCheck, IconAlert } from '../icons';

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm]       = useState({ title: '', author: '', year: '' });
  const [success, setSuccess] = useState('');
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);

  useEffect(() => {
    axios.get(`/books/${id}`)
      .then(res => {
        setForm({ title: res.data.title, author: res.data.author, year: res.data.year });
        setLoading(false);
      })
      .catch(() => { setError('Failed to load book details.'); setLoading(false); });
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!form.title.trim() || !form.author.trim() || !form.year) {
      setError('All fields are required.');
      return;
    }
    setSaving(true);
    axios.put(`/books/${id}`, form)
      .then(() => {
        setSuccess('Book updated successfully.');
        setSaving(false);
        setTimeout(() => navigate('/'), 1400);
      })
      .catch(err => {
        setError(err.response?.data?.error || 'Failed to update book.');
        setSaving(false);
      });
  };

  if (loading) return (
    <div className="page">
      <div className="loading-state"><div className="spinner" /><p>Loading book details...</p></div>
    </div>
  );

  return (
    <div className="page fade-in">
      <div className="page-header">
        <h2>Edit Book</h2>
        <p>Update the information for this book</p>
      </div>

      <div className="form-card">
        <div className="form-card-accent" />

        {success && (
          <div className="alert alert-success">
            <IconCheck size={15} /> {success}
          </div>
        )}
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
                value={form.title}
                onChange={handleChange}
                placeholder="Book title"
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
                value={form.author}
                onChange={handleChange}
                placeholder="Author name"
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
                value={form.year}
                onChange={handleChange}
                placeholder="Year"
                min="1000"
                max="2099"
              />
            </div>
          </div>

          <div className="btn-row">
            <button type="submit" className="btn-primary" disabled={saving}>
              <IconSave size={15} />
              {saving ? 'Saving...' : 'Update Book'}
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

export default EditBook;
