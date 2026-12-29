import {Route, Routes} from 'react-router';

import {ROUTES} from '#utils/routes.ts';
import HomePage from '#pages/HomePage/HomePage.tsx';




const AppRouter = () => {
    return (
        <Routes >
            <Route path={ROUTES.HOME} element={<HomePage/>}/>
        </Routes>
    );
};

export default AppRouter;