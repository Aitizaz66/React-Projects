import React, { useState } from "react";
import axios from "axios";
const CreatePost = () => {
  const [formData, setFormData] = useState({
    title: "",
    body: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        formData,
      );

      console.log("Post Created:", response.data);

      alert("Post created successfully!");
      setFormData({
        title: "",
        body: "",
      });
    } catch (error) {
      console.log(error);
      alert("Failed to create post.");
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <h1>Create Post</h1>
      <input
        type="text"
        name="title"
        placeholder="Enter Post Title"
        value={formData.title}
        required
        onChange={handleChange}
      />
      <textarea
        name="body"
        placeholder="Enter Post Body"
        value={formData.body}
        required
        onChange={handleChange}
      ></textarea>
      <button type="submit">Submit</button>
    </form>
  );
};
export default CreatePost;
