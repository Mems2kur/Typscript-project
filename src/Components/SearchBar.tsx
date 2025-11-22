import React from "react";
import axios from 'axios'
interface SearchProps {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  handleSearch: () => void;
}

export default function SearchBar({ query, setQuery, handleSearch }: SearchProps) {


  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!query.trim()) return;
    console.log("Searching for:", query);
    setQuery("");
    handleSearch();
  };
  const handleChange=(e: React.ChangeEvent<HTMLInputElement>)=>{
    setQuery(e.target.value)
  }

  return (
    <form onSubmit={handleSubmit} >
      <input 
        type="text" 
        value={query} 
        onChange={handleChange} 
      />
      <button type="submit">Search</button>
    </form>
  );
};


