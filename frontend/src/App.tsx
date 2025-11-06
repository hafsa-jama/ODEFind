import React from "react";
import "./App.css";
import {PopupManager} from "./components/InfoPopup";

function App() {
    return (
        <div className="App">
            <header className="App-header">
                <h3 style={{marginBottom: -30}}>Welcome to</h3>
                <h1>ODEFind</h1>
                <p style={{
                    overflowY: "scroll",
                    marginLeft: 100,
                    marginRight: 100,
                }}>
                    There are more than 19,000 educational facilities across Canada,
                    but there is currently no app or tool that allows analysts to easily
                    compare them across provinces. Education analysts across Canada find
                    it really difficult to compare educational facility availability across
                    provinces because the data is scattered and inconsistent, and it&#39;s extremely
                    time-consuming to do the comparison manually.<br/><br/>
                    Our app consists of an interactive dashboard for all of Canada that shows us the
                    data from ODEF and Statistics Canada. Users will be able to filter by province
                    and by facility type, view all information for each facility in a structured and
                    organized panel, and compare facility statistics between provinces. By using our
                    app, the user does not have to worry about manually comparing facilities to
                    figure out the availability, planning, and access initiatives. Our app
                    automatically visualizes availability, planning, and access patterns across
                    provinces. This allows the education analysts to produce insights
                    more quickly, convey results more effectively, and produce better,
                    evidence-based recommendations with significantly less effort.<br/><br/>
                    With the help of this app, you can provide evidence to senior decision makers
                    if as particular province is lacking educational facilities. Sign up to
                    visualize Canada’s educational facilities instantly and support faster,
                    evidence-based planning decisions.
                </p>
            </header>
            <PopupManager/>
        </div>
    );
}

export default App;
