import React, { useState } from 'react';
import axios from 'axios';

const AddPost = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const postData = {
      title: title,
      body: body,
      userId: 1, // optional, just to simulate data
    };

    try {
      const response = await axios.post('https://jsonplaceholder.typicode.com/posts', postData);
      console.log(response.data);
      setMessage('✅ Post added successfully!');
    } catch (error) {
      console.error('Error:', error);
      setMessage('❌ Failed to add post.');
    }
  };

  return (
    <div style={{ margin: '30px', fontFamily: 'Arial' }}>
      <h2>Add New Post</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Title:</label><br />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title"
            style={{ width: '300px', padding: '8px' }}
            required
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Body:</label><br />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Enter post content"
            style={{ width: '300px', height: '100px', padding: '8px' }}
            required
          ></textarea>
        </div>

        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
          Submit
        </button>
      </form>

      {message && <p style={{ marginTop: '15px' }}>{message}</p>}
    </div>
  );
};

export default AddPost;
