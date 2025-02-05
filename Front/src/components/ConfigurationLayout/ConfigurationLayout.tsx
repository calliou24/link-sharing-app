
import LinkConfigurationContextProvider from '../../context/LinkConfigurationContext';
import Navbar from '../Navbar/Navbar';
import { Outlet } from 'react-router';

const ConfigurationLayout = () => {
    return (
        <section className='grid grid-cols-2 gap-2 bg-neutral-50 w-screen h-screen p-10'>
            <LinkConfigurationContextProvider>
                <Navbar />
                <Outlet />
            </LinkConfigurationContextProvider>
        </section>
    );
}

export default ConfigurationLayout;
