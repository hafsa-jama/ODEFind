import React from "react";
import "./App.css";
import Map from "./components/Map";
import {SummaryPage} from "./components/SummaryPage";

function App() {
    return (
        <div className="App">
            <Map/>
            <SummaryPage/>
            <div className="header">
                <h1>ODEFind</h1>
            </div>
        </div>
    );
}

export default App;
