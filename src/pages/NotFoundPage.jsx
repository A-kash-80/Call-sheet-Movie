import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage({ text = "The page you’re looking for has moved or doesn’t exist." }) {
    return (
        <div className="not-found">
            <span>404</span>
            <h1>Scene not found</h1>
            <p>{text}</p>
            <Link to="/" className="btn btn-primary-custom">
                <ArrowLeft size={15} /> Back to dashboard
            </Link>
        </div>
    );
}
