// function App() {
//   return (

//   );
// }

// export default App;


//Goal: Build a component that fetches a random user and handles all states.

// Setup: Use https://randomuser.me/api/ as your endpoint.
// Requirements:Display a circular skeleton for the user image and a rectangular one for the name.If the fetch fails (try changing the URL to an invalid one to test), show a "Something went wrong" message.Add a "Fetch New User" button that resets the states and triggers a new call.



// just a reminder that the code snippet you provided is incomplete. You need to implement the logic to fetch a random user, handle loading and error states, and display the user information accordingly. Here's an example of how you can achieve this:

// import React, { useState, useEffect } from 'react';

// function App() {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fetchUser = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const response = await fetch('https://randomuser.me/api/');
//       if (!response.ok) {
//         throw new Error('Network response was not ok');
//       }
//       const data = await response.json();
//       setUser(data.results[0]);
//     } catch (err) {
//       setError('Something went wrong');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUser();
//   }, []);

//   return (
//     <div>
//       {loading && (
//         <div>
//           <div className="skeleton-circle"></div>
//           <div className="skeleton-rect"></div>
//         </div>
//       )}
//       {error && <p>{error}</p>}
//       {user && (
//         <div>
//           <img
//             src={user.picture.large}
//             alt={`${user.name.first} ${user.name.last}`}
//             style={{ borderRadius: '50%' }}
//           />
//           <h2>{`${user.name.first} ${user.name.last}`}</h2>
//         </div>
//       )}
//       <button onClick={fetchUser}>Fetch New User</button>
//     </div>
//   );
// }

// export default App;
      