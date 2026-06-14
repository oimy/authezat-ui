import Menu from '@components/menu/index.tsx';
import NotFoundPage from '@pages/error/notfound/index.tsx';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import './css/app.scss';
import Index from './main/pages';
import SigninPage from './main/pages/signin';
import { ROUTE_MILESTONES } from './routes.ts';

function App() {
    return (
        <>
            <main>
                <BrowserRouter>
                    <Routes>
                        <Route
                            path="/auth/signin"
                            element={
                                <Index title={'오테자 - 로그인'}>
                                    <SigninPage />
                                </Index>
                            }
                        />
                        <Route
                            path="/error/notfound"
                            element={
                                <Index title={'페이지를 찾을 수 없습니다'}>
                                    <NotFoundPage />
                                </Index>
                            }
                        />

                        {ROUTE_MILESTONES.map((route) => (
                            <Route
                                path={route.path}
                                element={
                                    <Index title={route.title}>
                                        <>
                                            <Menu routes={ROUTE_MILESTONES} />
                                            <route.page />
                                        </>
                                    </Index>
                                }
                            ></Route>
                        ))}

                        <Route path="/" element={<Navigate to="/auth/signin" replace />} />
                        <Route path="*" element={<Navigate to="/error/notfound" replace />} />
                    </Routes>
                </BrowserRouter>
            </main>
        </>
    );
}

export default App;
