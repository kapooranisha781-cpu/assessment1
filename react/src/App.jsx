// import './App.css'

// function App() {

//   return (
//     <div className="box">
//   <div className="row header">
//     <div className="header-banner">
//       {/* The banner background image is shown here from the style.css class="header-banner" where its location is specified so that it works across multiple pages without having to be updated on each page every time a change is made. (a good size is 1600 x 400 - cropable patterns and images work best to allow for different sized displays) */}
//       <div className="logo-button">
//         <a
//           href="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/demo-logo.png"
//           download=""
//           style={{ color: "lightgray", textDecoration: "none" }}
//         >
//           <img
//             style={{ verticalAlign: "top" }}
//             src="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/demo-logo.png"
//             alt="logo image"
//             height="60px"
//           />
//         </a>
//       </div>
//       <nav className="header-menu">
//         <ul className="tab-container">
//           <li>
//             <a
//               style={{
//                 textDecoration: "none",
//                 color: "gray",
//                 fontWeight: 700,
//                 paddingLeft: 0,
//                 marginLeft: "-24px"
//               }}
//               href="index.html"
//             >
//               Home
//             </a>
//           </li>
//           <li>
//             <a
//               style={{ textDecoration: "none", color: "gray" }}
//               href="page-about/index.html"
//             >
//               About
//             </a>
//           </li>
//           <li>
//             <a
//               style={{ textDecoration: "none", color: "gray" }}
//               href="page-downloads/index.html"
//             >
//               Downloads
//             </a>
//           </li>
//           {/* Code for expanding search box below (google is used as a default - add homepage link to search your own site) */}
//           <li className="search-wrapper">
//             <form action="https://www.google.com/search" className="search">
//               <input
//                 className="search"
//                 type="search"
//                 name="q"
//                 placeholder="Search Google"
//                 required=""
//               />
//               <button type="submit">
//                 <i className="search-icon-gray" />
//               </button>
//               {/* or you could use: <img src="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/search-icon-gray.png" height="18px"/> instead of css base64 <i> */}
//             </form>
//           </li>
//         </ul>
//       </nav>
//       <div>
//         {/* Add your banner image here */}
//         <img
//           style={{ marginTop: "-5px" }}
//           src="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/banner-image.png"
//           width="100%"
//         />
//       </div>
//       {/* You can also add a div here for some heading text
// 			<div style="margin-top:38px;">
// 				<h1 style="color: black; font-family: georgia, garamond, serif; font-size: 40px; text-align: left; margin-left: 50px; margin-right: 50px;">
// 				Heading (h1) - THIS IS A SIMPLE HTML/CSS WEBSITE TEMPLATE WITH A BANNER FOR HOSTING ON GITHUB
// 				</h1>
// 			</div> */}
//     </div>
//   </div>
//   {/* row header closing */}
//   <div className="row content">
//     <br />
//     <div className="float-right">
//       <content-image>
//         <a href="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/test-image-1.jpg">
//           <img
//             src="https://boxbot6.github.io/simple-website-template-with-banner-v3/thumbnails/test-image-1-thumb.jpg"
//             alt="Familiar Trees By G. S. Boulger"
//             width={300}
//           />
//         </a>
//       </content-image>
//     </div>
//     <div className="content-text">
//       <p
//         style={{
//           fontFamily:
//             'Cambria, Cochin, Georgia, Times, "Times New Roman", serif',
//           fontSize: "x-large"
//         }}
//       >
//         Place your Intro text here, place your text here, place your text here,
//         place your text here, place your text here, place your text here, place
//         your text here, place your text here, place your text here,{" "}
//         <i>place your text here, </i>place your text here,{" "}
//         <i>place your text here.</i>
//       </p>
//       <br />
//       <h2>Images:</h2>
//       <p>
//         Click on each of the images below to open a high-res version. Visit the
//         downloads page for a .zip file containing all of the hi-res images.
//       </p>
//       <br />
//       <br />
//       {/* <hr> */}
//       {/* this makes a line */}
//     </div>
//     <div className="center">
//       <div className="grid-container-4-2">
//         <div>
//           <a href="page-downloads/index.html">
//             <img
//               src="https://boxbot6.github.io/simple-website-template-with-banner-v3/thumbnails/card-1-january-1a-cigarette-cards-john-player-and-sons-a-nature-calendar-thumb.jpg"
//               width="100%"
//             />
//             <br />
//             <br />
//             page-downloads/index.html
//           </a>
//         </div>
//         <div>
//           <a href="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/card-1-january-1b-cigarette-cards-john-player-and-sons-a-nature-calendar.jpg">
//             <img
//               src="https://boxbot6.github.io/simple-website-template-with-banner-v3/thumbnails/card-1-january-1b-cigarette-cards-john-player-and-sons-a-nature-calendar-thumb.jpg"
//               width="100%"
//             />
//             <br />
//             <br />
//             January No. 1. (back)
//           </a>
//         </div>
//         <div>
//           <a href="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/card-2-january-2a-cigarette-cards-john-player-and-sons-a-nature-calendar.jpg">
//             <img
//               src="https://boxbot6.github.io/simple-website-template-with-banner-v3/thumbnails/card-2-january-2a-cigarette-cards-john-player-and-sons-a-nature-calendar-thumb.jpg"
//               width="100%"
//             />
//             <br />
//             <br />
//             January No. 2. (front)
//           </a>
//         </div>
//         <div>
//           <a href="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/card-2-january-2b-cigarette-cards-john-player-and-sons-a-nature-calendar.jpg">
//             <img
//               src="https://boxbot6.github.io/simple-website-template-with-banner-v3/thumbnails/card-2-january-2b-cigarette-cards-john-player-and-sons-a-nature-calendar-thumb.jpg"
//               width="100%"
//             />
//             <br />
//             <br />
//             January No. 2. (back)
//           </a>
//         </div>
//         <div>
//           <a href="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/card-3-february-1a-cigarette-cards-john-player-and-sons-a-nature-calendar.jpg">
//             <img
//               src="https://boxbot6.github.io/simple-website-template-with-banner-v3/thumbnails/card-3-february-1a-cigarette-cards-john-player-and-sons-a-nature-calendar-thumb.jpg"
//               width="100%"
//             />
//             <br />
//             <br />
//             February No. 1. (front)
//           </a>
//         </div>
//         <div>
//           <a href="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/card-3-february-1b-cigarette-cards-john-player-and-sons-a-nature-calendar.jpg">
//             <img
//               src="https://boxbot6.github.io/simple-website-template-with-banner-v3/thumbnails/card-3-february-1b-cigarette-cards-john-player-and-sons-a-nature-calendar-thumb.jpg"
//               width="100%"
//             />
//             <br />
//             <br />
//             February No. 1. (back)
//           </a>
//         </div>
//         <div>
//           <a href="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/card-4-february-2a-cigarette-cards-john-player-and-sons-a-nature-calendar.jpg">
//             <img
//               src="https://boxbot6.github.io/simple-website-template-with-banner-v3/thumbnails/card-4-february-2a-cigarette-cards-john-player-and-sons-a-nature-calendar-thumb.jpg"
//               width="100%"
//             />
//             <br />
//             <br />
//             February No. 2. (front)
//           </a>
//         </div>
//         <div>
//           <a href="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/card-4-february-2b-cigarette-cards-john-player-and-sons-a-nature-calendar.jpg">
//             <img
//               src="https://boxbot6.github.io/simple-website-template-with-banner-v3/thumbnails/card-4-february-2b-cigarette-cards-john-player-and-sons-a-nature-calendar-thumb.jpg"
//               width="100%"
//             />
//             <br />
//             <br />
//             February No. 2. (back)
//           </a>
//         </div>
//         <div>
//           <a href="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/card-5-march-1a-cigarette-cards-john-player-and-sons-a-nature-calendar.jpg">
//             <img
//               src="https://boxbot6.github.io/simple-website-template-with-banner-v3/thumbnails/card-5-march-1a-cigarette-cards-john-player-and-sons-a-nature-calendar-thumb.jpg"
//               width="100%"
//             />
//             <br />
//             <br />
//             March No. 1. (front)
//           </a>
//         </div>
//         <div>
//           <a href="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/card-5-march-1b-cigarette-cards-john-player-and-sons-a-nature-calendar.jpg">
//             <img
//               src="https://boxbot6.github.io/simple-website-template-with-banner-v3/thumbnails/card-5-march-1b-cigarette-cards-john-player-and-sons-a-nature-calendar-thumb.jpg"
//               width="100%"
//             />
//             <br />
//             <br />
//             March No. 1. (back)
//           </a>
//         </div>
//         <div>
//           <a href="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/card-6-march-2a-cigarette-cards-john-player-and-sons-a-nature-calendar.jpg">
//             <img
//               src="https://boxbot6.github.io/simple-website-template-with-banner-v3/thumbnails/card-6-march-2a-cigarette-cards-john-player-and-sons-a-nature-calendar-thumb.jpg"
//               width="100%"
//             />
//             <br />
//             <br />
//             March No. 2. (front)
//           </a>
//         </div>
//         <div>
//           <a href="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/card-6-march-2b-cigarette-cards-john-player-and-sons-a-nature-calendar.jpg">
//             <img
//               src="https://boxbot6.github.io/simple-website-template-with-banner-v3/thumbnails/card-6-march-2b-cigarette-cards-john-player-and-sons-a-nature-calendar-thumb.jpg"
//               width="100%"
//             />
//             <br />
//             <br />
//             March No. 2. (back)
//           </a>
//         </div>
//         <br />
//         <br />
//       </div>
//       {/* grid-container-4-2 closing */}
//     </div>
//     {/* center closing */}
//   </div>
//   {/* row content closing */}
//   <div className="row footer">
//     <div className="footer">
//       <a style={{ fontWeight: 700 }} href="index.html">
//         Home
//       </a>{" "}
//       |<a href="page-about/index.html">About</a> |
//       <a href="page-downloads/index.html">Downloads</a> &nbsp;
//       <p>Copyright © none for this page. No Rights Reserved.</p>
//     </div>
//   </div>
//   {/* row footer closing */}
// </div>

//   )
// }

// export default App





import './App.css'
import Header from './components/Header'
import Main from './components/Main'
import Footer from './components/Footer'

function App() {
  return (
    <div className="box">
      <Header/>
      <Main/>
      <Footer />
    </div>
  )
}

export default App



























































