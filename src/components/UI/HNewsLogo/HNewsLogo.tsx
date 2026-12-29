import {Link} from 'react-router';

import logo from './logo.svg';
import {ROUTES} from "#utils/routes";


export const HNewsLogo = () => {
    return (
        <Link to={ROUTES.HOME} className="flex items-center gap-2">
            <img src={logo} alt="" className="w-11 h-11"/>
            <span className="text-3xl font-bold text-gray-900">
                HNews
            </span>
        </Link>
    );
};

