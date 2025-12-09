import type { ReactElement } from 'react';
import { Routes, Route } from 'react-router-dom';
import { path } from '@router/route.utils';
import Home from '@views/pages/Home/Home';
import Header from '@components/Header/Header';

function Router(): ReactElement {
    return (
        <>
            <Header />
            <Routes>
                <Route path={path('home', null, false)} element={<Home />} />
            </Routes>
        </>
    );
}

export default Router;