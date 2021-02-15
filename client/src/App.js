import React from 'react';
import { BrowserRouter as Router, Route, Switch, Link } from 'react-router-dom';
import Home from './pages/Home';
import BookAsset from './pages/BookAsset';
import Calendar from './pages/Calendar';

function App() {
  return (
    <Router>
      <nav className="navbar">
        <Link to="/" className="brand">bokaNu</Link>
        <div className="nav-links">
          <Link to="/">Assets</Link>
          <Link to="/calendar">Calendar</Link>
        </div>
      </nav>

      <main className="container">
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/book/:id" component={BookAsset} />
          <Route path="/calendar" component={Calendar} />
        </Switch>
      </main>
    </Router>
  );
}

export default App;
