import React from 'react';

export const Filter = ({
  filterItem,
  activeFilters,
  setActiveFilters,
  activeFilterOptions,
  onUpdateFilter,
}) => {
  const handleChange = (type, value) => {
    if (isExisted(value)) {
      removeOption(type, value);
    } else {
      addOption(type, value);
    }
    onUpdateFilter();
  };

  //small change needed
  const isExisted = (value) => {
    return activeFilterOptions.includes(value);
  };

  //correct
  const updateFilter = (type) => {
    let updatedFilters = activeFilters.map((af) => {
      if (af.type === type) {
        af.options = activeFilterOptions;
      }
      return af;
    });
    setActiveFilters(updatedFilters);
  };

  const removeOption = (type, value) => {
    let index = activeFilterOptions.indexOf(value);
    activeFilterOptions.splice(index, 1);
    updateFilter(type);
  };

  const addOption = (type, value) => {
    activeFilterOptions.push(value);
    updateFilter(type);
  };

  return (
    <div key={filterItem.id} className={filterItem.id === 0 ? null : 'pt-10'}>
      <fieldset>
        <legend className='block text-sm font-medium text-gray-900'>
          {filterItem.title}
        </legend>

        <div className='space-y-3 pt-6'>
          {filterItem.options.map((option, optionIdx) => (
            <div
              key={`${option.value}- -${optionIdx}`}
              className='flex items-center'
            >
              <input
                defaultValue={option.value}
                type='checkbox'
                className='h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500'
                onChange={() => handleChange(filterItem.id, option.value)}
                checked={isExisted(option.value)}
              />
              <label className='ml-3 text-sm text-gray-600'>
                {option.label}
              </label>
            </div>
          ))}
        </div>
      </fieldset>
    </div>
  );
};
