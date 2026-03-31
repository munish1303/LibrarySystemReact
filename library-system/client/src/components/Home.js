import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  IconSearch, IconEdit, IconTrash, IconBooks, IconUser, IconCalendar
} from '../icons';

const SPINE_COLORS = [
  '#635bff', '#00c2a8', '#f59e0b', '#e879f9',
  '#38bdf8', '#f97316', '#22c55e', '#ec4899',
];

const getSpine = (id) => SPINE_COLORS[(id - 1) % SPINE_COLORS.length];

function Home() {
  const [books, setBooks]       = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch]     = useState('');
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const navigate = useNavigate();

  useEffect(() => { fetchBooks(); }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      books.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        String(b.year).includes(q)
      )
    );
  }, [search, books]);

  const fetchBooks = () => {
    setLoading(true);
    axios.get('/books')
      .then(res => { setBooks(res.data); setLoading(false); })
      .catch(() => { setError('Unable to reach the server. Is it running?'); setLoading(false); });
  };

  const uniqueAuthors = new Set(books.map(b => b.author)).size;
  const latestYear    = books.length ? Math.max(...books.map(b => b.year)) : null;

  return (
    <div className="page fade-in">
      {/* Header */}
      <div className="page-header">
        <h2>Book Collection</h2>
        <p>Browse, search and manage your entire library catalog</p>
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-icon-box indigo"><IconBooks size={20} /></div>
          <div>
            <div className="stat-value">{books.length}</div>
            <div className="stat-label">Total Books</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon-box teal"><IconUser size={20} /></div>
          <div>
            <div className="stat-value">{uniqueAuthors}</div>
            <div className="stat-label">Unique Authors</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon-box amber"><IconCalendar size={20} /></div>
          <div>
            <div className="stat-value">{latestYear ?? '—'}</div>
            <div className="stat-label">Latest Year</div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <div className="search-wrap">
          <IconSearch size={15} />
          <input
            className="search-input"
            type="text"
            placeholder="Search by title, author or year..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        {search && (
          <span className="result-count">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-error" style={{ marginBottom: 20 }}>
          {error}
        </div>
      )}

      {/* Table */}
      {loading ? (
        <div className="loading-state">
          <div className="spinner" />
          <p>Loading your library...</p>
        </div>
      ) : (
        <div className="table-wrap">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><IconBooks size={24} /></div>
              <h3>{search ? 'No matching books' : 'No books yet'}</h3>
              <p>{search ? 'Try a different search term.' : 'Click "Add Book" in the nav to get started.'}</p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th style={{ width: 56 }}>#</th>
                  <th>Title</th>
                  <th>Author</th>
                  <th style={{ width: 90 }}>Year</th>
                  <th style={{ width: 140 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(book => (
                  <tr key={book.id}>
                    <td><span className="chip-id">{book.id}</span></td>
                    <td>
                      <div className="book-cell">
                        <div
                          className="book-spine"
                          style={{ background: getSpine(book.id) }}
                        />
                        <div>
                          <div className="book-title">{book.title}</div>
                          <div className="book-author-sub">{book.author}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ color: 'var(--text-sub)', fontSize: '0.875rem' }}>
                      {book.author}
                    </td>
                    <td><span className="chip-year">{book.year}</span></td>
                    <td>
                      <button
                        className="action-btn btn-edit-row"
                        onClick={() => navigate(`/edit/${book.id}`)}
                      >
                        <IconEdit size={13} /> Edit
                      </button>
                      <button
                        className="action-btn btn-del-row"
                        onClick={() => navigate(`/delete/${book.id}`)}
                      >
                        <IconTrash size={13} /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

export default Home;
