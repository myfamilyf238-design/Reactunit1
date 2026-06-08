import React from 'react'

const App = () => {
  
  const yourName = " Iam Ruksar Mahek Sultana";
  const yourAim = " Want to Become a Frontend Developer";
  const funFact = "My console.log in browser is my best friend";

  return (
    <div className="profile-card">
      <h1>{yourName}</h1>
      <h2>{yourAim}</h2>
      <p><strong>Fun Fact:</strong> {funFact}</p>
    </div>
  )
}

export default App