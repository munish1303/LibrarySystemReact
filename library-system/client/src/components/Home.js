import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Home() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = () => {
    axios.get('/books')
      .then(res => setBooks(res.data))
      .catch(() => setError('Failed to load books. Is the server running?'));
  };

  return (
    <div>
      <h2>Book List</h2>
      {error && <p className="msg-error">{error}</p>}
      {books.length === 0 && !error ? (
        <p>No books found. Add one!</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Author</th>
              <th>Year</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map(book => (
              <tr key={book.id}>
                <td>{book.id}</td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.year}</td>
                <td>
                  <button onClick={() => navigate(`/edit/${book.id}`)}>Edit</button>
                  <button className="btn-danger" onClick={() => navigate(`/delete/${book.id}`)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Home;
