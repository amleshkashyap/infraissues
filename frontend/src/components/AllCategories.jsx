import { useOutletContext } from 'react-router-dom'
import style from './css/all-categories.module.css'

function AllCategories() {
    const { categories } = useOutletContext()
    console.log("Reading All Categories");

    function getCategoryName(categoryId) {
        const category = categories.find((member) => member.id === categoryId)
        return category ? category.name : categoryId || 'Unassigned'
    }

    return (
        <section className={style.page}>
            <div className={style.heading}>
                <div>
                    <h2>All Categories</h2>
                    <p>Review all the current categories.</p>
                </div>
                <span className={style.count}>{categories.length} total</span>
            </div>

            <div className={style.tableCard}>
                <div className={style.demoNote}>Categories</div>
                <div className={style.tableScroll}>
                    <table className={style.table}>
                        <thead>
                        <tr>
                            <th scope="col">ID</th>
                            <th scope="col">Category Name</th>
                            <th scope="col">Description</th>
                        </tr>
                        </thead>
                        <tbody>
                        {categories.length === 0 ? (
                            <tr>
                                <td>No Categories Have Been Found.</td>
                            </tr>
                        ) : (
                            categories.map((category) => (
                                <tr key={category.id}>
                                    <td>{category.id}</td>
                                    <td>{category.name}</td>
                                    <td>{category.description}</td>
                                </tr>
                            )))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}

export default AllCategories
