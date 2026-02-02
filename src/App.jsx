import Navbar from './assets/components/Navbar'
import Panel from './assets/components/Panel'
import Footer from './assets/components/Footer'

const App = () => {
    return (
        <main className='min-h-screen flex flex-col'>   {/* DONE TO MAKE FOTTER STICKED TO BOTTOM AND NOT INTERFERE WHILE SCROLLING */}
            <div className='flex-grow'>
                <Navbar />
                <Panel />
            </div>
            <footer className=' bg-white h-12 flex justify-center item items-center w-full'>
                <Footer />
            </footer>
        </main>
    )
}

export default App
