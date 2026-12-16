import React, { Component } from 'react';
import './App.css';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

// CW-06 starter files and produce data: https://codd.cs.gsu.edu/~lhenry23/Web/cws/cw06JS_React/v1/index.html
const produce = [
    { name: "Apple", type: "Fruit" },
    { name: "Banana", type: "Fruit" },
    { name: "Carrot", type: "Vegetable" },
    { name: "Broccoli", type: "Vegetable" },
    { name: "Orange", type: "Fruit" },
    { name: "Spinach", type: "Vegetable" }
];

class App extends Component {
    render() {
        return (
            <main className="App">
                <header>
                    <HelloWorld />
                    <Counter />
                </header>
                <FilteredList items={produce} />
            </main>
        );
    }
}

export default App;
