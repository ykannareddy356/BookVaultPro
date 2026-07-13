import { useSelector } from "react-redux";
import DashboardCard from "./DashboardCard";

function StatsGrid() {

    const {
        availableBooks,
        borrowedBooks,
        genres,
    } = useSelector(state => state.dashboard);
    const { totalBooks } = useSelector((state) => state.books);

    return (
        <div className="stats-grid">

            <DashboardCard
                title="Total Books"
                value={totalBooks}
            />

            <DashboardCard
                title="Available"
                value={availableBooks}
            />

            <DashboardCard
                title="Borrowed"
                value={borrowedBooks}
            />

            <DashboardCard
                title="Genres"
                value={genres}
            />

        </div>
    );
}

export default StatsGrid;