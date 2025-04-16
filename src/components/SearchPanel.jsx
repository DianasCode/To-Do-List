import React, { useEffect, useState } from 'react';
import './SearchPanel.css';


  
  const name = ['Alice','Bob','Djec','Rick'];

  const SearchPanel = () => {

  const [query,setQuery] =  useState('');

     const [filteredNames,setFilterNames] = useState(name);
     useEffect (() => {
      const results = name.filter(name => name.toLowerCase().includes(query.toLowerCase));
      setFilterNames(results)
     },[query]) 


  return (
    <div className="panel">
      <h2>Панель ввода</h2>
      <input
        type="text"
        placeholder="Введите текст"
        value = {query}
        onChange = {(e) => setQuery(e.target.value)}
      />
      <ul>{filteredNames.lenght > 0?(filteredNames.map((name,index) => (<li key={index}>{name}</li>)) ):(<li>нет совпадения</li>)}</ul>
    </div>
  );
}


export default SearchPanel;