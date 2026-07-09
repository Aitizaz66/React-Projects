import React from "react";

const UserForm = ({ onAddUser }) => {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [error, setError] = React.useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !email || !phone) {
            setError("Please fill in all fields");
            return;
        }
        const newUser = {
            id: Date.now(),
            name: name,
            email: email,
            phone: phone,
        };
        onAddUser(newUser);
        setEmail("");
        setName("");
        setPhone("");
        setError("");
    }
  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h3 style={{ marginTop: "40px", marginBottom: "20px" }}>Add New User</h3>
      <input
        type="text"
        placeholder="[ Enter Your Name ]"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="[ Enter Your Email ]"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="tel"
        placeholder="[ Enter Your Phone No ]"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div style={{ marginTop: "10px" }}>
        <button type="submit">[ Add User ]</button>
      </div>
    </form>
  );
};

export default UserForm;
