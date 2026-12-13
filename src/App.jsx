import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import {
    createCallSheet,
    deleteCallSheet,
    getAllCallSheets,
    updateCallSheet,
} from "./services/callSheetStorage";
import DashboardPage from "./pages/DashboardPage";
import CreateCallSheetPage from "./pages/CreateCallSheetPage";
import EditCallSheetPage from "./pages/EditCallSheetPage";
import ViewCallSheetPage from "./pages/ViewCallSheetPage";
import SharedCallSheetPage from "./pages/SharedCallSheetPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
    const [sheets, setSheets] = useState(getAllCallSheets);

    useEffect(() => {
        const refreshSheets = () => setSheets(getAllCallSheets());
        window.addEventListener("storage", refreshSheets);
        return () => window.removeEventListener("storage", refreshSheets);
    }, []);

    // Save to LocalStorage and refresh the list shown on the dashboard.
    const saveSheet = (id, data, editing) => {
        const savedSheet = editing
            ? updateCallSheet(id, data)
            : createCallSheet(data);
        setSheets(getAllCallSheets());
        return savedSheet;
    };

    const removeSheet = (id) => {
        deleteCallSheet(id);
        setSheets(getAllCallSheets());
    };

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/share" element={<SharedCallSheetPage />} />
                <Route
                    path="/"
                    element={
                        <MainLayout>
                            <DashboardPage
                                sheets={sheets}
                                onDelete={removeSheet}
                            />
                        </MainLayout>
                    }
                />
                <Route
                    path="/sheets"
                    element={
                        <MainLayout>
                            <DashboardPage
                                sheets={sheets}
                                onDelete={removeSheet}
                                all
                            />
                        </MainLayout>
                    }
                />
                <Route
                    path="/upcoming"
                    element={
                        <MainLayout>
                            <DashboardPage
                                sheets={sheets}
                                onDelete={removeSheet}
                                upcomingOnly
                            />
                        </MainLayout>
                    }
                />
                <Route
                    path="/create"
                    element={
                        <MainLayout>
                            <CreateCallSheetPage onSave={saveSheet} />
                        </MainLayout>
                    }
                />
                <Route
                    path="/edit/:id"
                    element={
                        <EditCallSheetPage sheets={sheets} onSave={saveSheet} />
                    }
                />
                <Route
                    path="/view/:id"
                    element={
                        <MainLayout>
                            <ViewCallSheetPage sheets={sheets} />
                        </MainLayout>
                    }
                />
                <Route
                    path="*"
                    element={
                        <MainLayout>
                            <NotFoundPage />
                        </MainLayout>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}
