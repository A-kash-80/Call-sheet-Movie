import { useParams } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import CallSheetFormPage from "./CallSheetFormPage";

export default function EditCallSheetPage({ sheets, onSave }) {
    const { id } = useParams();
    const sheet = sheets.find((item) => item.id === id);
    return (
        <MainLayout>
            <CallSheetFormPage key={id} sheet={sheet} onSave={onSave} editing />
        </MainLayout>
    );
}
