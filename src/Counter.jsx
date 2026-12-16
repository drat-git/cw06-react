import React, { Component } from 'react';

class Counter extends Component {
    constructor(props) {
        super(props);

        this.state = {
            count: 5
        };
    }

    incrementCount = () => {
        this.setState(previous => ({
            count: previous.count + 1
        }));
    }

    render() {
        return (
            <div className="counter">
                <span>Counter</span>
                <strong aria-live="polite">{this.state.count}</strong>
                <button type="button" onClick={this.incrementCount}>
                    <span aria-hidden="true">+</span> Increment
                </button>
            </div>
        );
    }
}

export default Counter;
