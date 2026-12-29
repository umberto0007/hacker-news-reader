import AppRouter from './router/router.tsx';
import Header from './components/UI/Header/Header.tsx';
import Footer from './components/UI/Footer/Footer.tsx';

function App() {
    return (
        <div className='min-h-screen flex flex-col items-center'>
            <Header/>
            <AppRouter/>
            <Footer/>
        </div>
    );
}

export default App;
