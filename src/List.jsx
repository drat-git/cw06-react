import React, { Component } from 'react';

class List extends Component {
  renderList() {
    const items = this.props.items.map(item => {
      return (
        <li key={item.name} className={item.name}>
          {item.name}
          <small>{item.type}</small>
        </li>
      );
    });

    return items;
  }

  render() {
    return (
      <ul>
        {this.renderList()}
      </ul>
    );
  }
}

export default List;
