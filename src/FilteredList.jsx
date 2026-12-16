import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

class FilteredList extends Component {
  constructor(props) {
    super(props);

    //The state is just a list of key/value pairs (like a hashmap)
    this.state = {
      search: "",
      type: "All"
    };
  }

  //Sets the state whenever the user types on the search bar
  onSearch = (event) => {
    this.setState({ search: event.target.value.trim().toLowerCase() });
  }

  onFilter = (eventKey) => {
    this.setState({ type: eventKey });
  }

  filterItem = (item) => {
    const matchesSearch = item.name.toLowerCase().includes(this.state.search);
    // All skips the type check but keeps the current search.
    const matchesType = this.state.type === "All" || item.type === this.state.type;
    return matchesSearch && matchesType;
  }

  render() {
    const items = this.props.items.filter(this.filterItem);
    const typeLabel = this.state.type === "Vegetable" ? "Vegetables" : this.state.type;

    return (
      <section className="filter-list">
        <div className="list-heading">
          <h2>Fresh produce</h2>
          <span role="status">
            {items.length === 0 ? "No matches" : "Showing " + items.length + " of " + this.props.items.length}
          </span>
        </div>

        <div className="filters">
          <div className="search">
            <label htmlFor="produce-search" className="sr-only">Search produce</label>
            <span className="glyphicon glyphicon-search" aria-hidden="true"></span>
            <input id="produce-search" type="search" placeholder="Search produce" onChange={this.onSearch} />
          </div>
          <DropdownButton id="produce-type" title={"Type: " + typeLabel} onSelect={this.onFilter}>
            <MenuItem eventKey="All">All</MenuItem>
            <MenuItem eventKey="Fruit">Fruit</MenuItem>
            <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
          </DropdownButton>
        </div>

        {items.length === 0 && <p>Try another name or change the type to All.</p>}
        <List items={items} />
      </section>
    );
  }
}

export default FilteredList;
