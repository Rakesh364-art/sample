import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Where do you live</h1>
      <h2>to claim exceutive offers in your area or apartment</h2>
      <div classname="input-field">
        <input type="text" placeholder="search by apartment / area"></input>
      </div>
      <div classname="input-locField">
        <input type="text" placeholder='use my current location'></input>
      </div>
      <h3>are you a college student?</h3>
       <h3>we have exclusive offers for you</h3>
       <br></br>
       <div className="endPart">
        <h4>select atlest your apartment/area</h4>
        <input></input>

       </div>
    </div>
  );
}

export default App;
