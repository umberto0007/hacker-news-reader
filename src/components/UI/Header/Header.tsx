import {HNewsLogo} from '../HNewsLogo/HNewsLogo.tsx';
import {NavLink} from 'react-router';
import {ROUTES} from '#utils/routes.ts';

const Header = () => {
    return (
        <header className='fixed w-full top-0 z-50 bg-sky-200'>
            <div className='px-20 m-auto'>
                <div className='max-w-1440 h-16 m-auto flex justify-between items-center'>
                    <HNewsLogo/>
                    <nav className='flex gap-6'>
                        <NavLink to={ROUTES.FEED} className={({isActive}) =>
                            `tracking-wide text-xl uppercase transition-colors duration-200 ${
                                isActive
                                    ? 'text-[#F26522]'
                                    : 'text-black hover:text-[#F26522]'
                            }`
                        }>
                            top
                        </NavLink>
                        <NavLink to={ROUTES.FEED} className={({isActive}) =>
                            `tracking-wide text-xl uppercase transition-colors duration-200 ${
                                isActive
                                    ? 'text-[#F26522]'
                                    : 'text-black hover:text-[#F26522]'
                            }`
                        }>
                            new
                        </NavLink>
                        <NavLink to={ROUTES.FEED} className={({isActive}) =>
                            `tracking-wide text-xl uppercase transition-colors duration-200 ${
                                isActive
                                    ? 'text-[#F26522]'
                                    : 'text-black hover:text-[#F26522]'
                            }`
                        }>
                            best
                        </NavLink>
                        <NavLink to={ROUTES.FEED} className={({isActive}) =>
                            `tracking-wide text-xl uppercase transition-colors duration-200 ${
                                isActive
                                    ? 'text-[#F26522]'
                                    : 'text-black hover:text-[#F26522]'
                            }`
                        }>
                            favorites
                        </NavLink>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;