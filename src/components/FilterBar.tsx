
import React from 'react';

interface FilterBarProps {
  onTypeChange: (type: string) => void;
  selectedType: string;
}

const FilterBar: React.FC<FilterBarProps> = ({ onTypeChange, selectedType }) => {
  const types = ['All', 'Theft', 'Vandalism', 'Robbery', 'Assault'];

  return (
    <div className="filter-bar card card--padding">
      <label className="filter-bar__label" htmlFor="crime-type">Filter by Type:</label>
      <select 
        id="crime-type"
        className="filter-bar__select" 
        value={selectedType}
        onChange={(e) => onTypeChange(e.target.value)}
      >
        {types.map(type => (
          <option key={type} value={type}>{type}</option>
        ))}
      </select>
    </div>
  );
};

export default FilterBar;
