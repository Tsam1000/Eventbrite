import { BrowserRouter, Route, Routes } from 'react-router-dom'
import '../public/style/global.css'
import { ToastContainer } from 'react-toastify'
import GeneralLayout from './layout/GeneralLayout'
import HomePage from './pages/home/HomePage'
import AuthLayout from './layout/AuthLayout'
import Signin from './pages/signin'
import SearchLayout from './layout/SearchLayout'
import Search from './pages/search'
import Events from './pages/events'
import OrganizerLayout from './layout/OrganizerLayout'
import CreateEvent from './pages/create-event'
import FindMyTicket from './pages/find-my-ticket'

function App() {

  return (
    <>
      <BrowserRouter>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        <Routes>
          <Route element={<GeneralLayout />}>
            <Route path="/" element={<HomePage />} />
          </Route>  
          <Route element = {<AuthLayout />}>
            <Route path="/signin" element= {<Signin />} />
            <Route path="/find-my-ticket" element= {<FindMyTicket />} />
          </Route>
          <Route element = {<SearchLayout />}>
            <Route path="/search" element= {<Search />} />
            <Route path="/events" element= {<Events />} />
          </Route>
          <Route element = {<OrganizerLayout />}>
            <Route path="/create-event" element= {<CreateEvent />} />
            {/* <Route path="" element= {<Events />} /> */}
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
