
// import { ToastContainer, toast } from 'react-toastify';
import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css'
import Navber from './Components/Navber/Navber';
import Banner from './Components/Banner/Banner';
import Customers from './Components/Customers/Customers';
import Task from './Components/Task/Task';
import Footer from './Components/Footer/Footer';
import { Suspense, useState,useEffect } from 'react';


function App() {
  const [allTicket, setAllTicket] =useState([])
  const [ticket, setTicket] = useState([])
  const [resolved, SetResolved] =useState([])



   useEffect(() => {
    fetch('./TicketIssue.json')
      .then(res => res.json())
      .then(data => setAllTicket(data));
  }, []);

  return (
    <>
    <Navber ></Navber>
    <div className='bg-gray-100 pb-20'>
    <Banner ticket={ticket} resolved={resolved}></Banner>
    <div className='grid grid-cols-[1fr] md:grid-cols-[3fr_1fr] gap-7 mx-5 md:mx-10 mt-10'>
      <Suspense fallback={<p>Data is Loading.....</p>}>
      <Customers allTicket={allTicket} ticket={ticket} setTicket= {setTicket} ></Customers>
      </Suspense>

    <Task allTicket={allTicket} setAllTicket={setAllTicket} setTicket={setTicket}  resolved ={resolved} SetResolved={SetResolved}  ticket={ticket}></Task>
    </div>
    </div>
    <Footer></Footer>




      <ToastContainer />
    </>
  )
}

export default App
