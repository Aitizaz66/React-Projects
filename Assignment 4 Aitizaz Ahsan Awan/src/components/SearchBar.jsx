const SearchBar = (props) => {
  return (
    <div style={{ marginBottom: "40px" }}>
      [{" "}
      <input
        type="text"
        placeholder="Search by name..."
        value={props.value}
        onChange={props.onChange}
      />{" "}
      ]
    </div>
  );
};
export default SearchBar;
