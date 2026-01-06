import React, { Component } from 'react';
import  './App.css';
class App extends Component {
  constructor() {
    super();
   this.state = {data: {
      name: "Karthik",
      role: "Developer",
      bio: "A passionate learner focused on technology, problem-solving, and continuous growth.",
      status: [{label: "Posts", value: "84"},
               {label: "Followers", value: "2.7k"},
               {label: "Following", value: "180"}]

   }};
  }
  render() {
    const {data} = this.state;
    const BASEURL = import.meta.env.BASE_URL;
    return (
      <div className='app'>
        <div className='profile'>
         <img src={BASEURL+"user.png"} alt='Profile' />
         <div className = "info">
          <legend className='name'>{data.name}</legend>
          <legend className='role'>{data.role}</legend>
          <legend className='bio'>{data.bio}</legend>
         <button className='follow'>Follow</button>
         <button className='message'>Message</button>
         </div>
        </div>
        <div className='status'>
          {data.status.map((data) => (
            <div className="info">
              <legend className="value">{data.value}</legend>
              <legend className="label">{data.label.toUpperCase()}</legend>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default App;
