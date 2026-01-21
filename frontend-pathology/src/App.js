import logo from './logo.svg';
import './App.css';
import Navbar from './CommonComponents/Navbar/navbar';
import HomeScreen from './Pages/HomeScreen/homeScreen';
import Footer from './CommonComponents/Footer/footer';

function App() {
  return (
    <div className="App">
      <Navbar/>
      <HomeScreen/>
      <Footer/>

     
    </div>
  );
}

export default App;
