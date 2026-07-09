const UserCard = ({ user, onRemove }) => {
    
    return (
    <div className="user-card">
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      <button onClick={() => onRemove(user.id)}>[Remove]</button>
    </div>
  );
};
export default UserCard;
