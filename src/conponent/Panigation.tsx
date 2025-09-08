type Props = {
    totalItems: number
    pageSize: number
    currentPage: number
    onPageChange?: (page: number) => void
    onPageSizeChange?: (size: number) => void
};

export default function Pagination({ totalItems, pageSize, currentPage, onPageChange, onPageSizeChange }: Props) {
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
    const pageSizeOptions = [3, 5, 10]

    return (
        <div className="pagination">
            <div className="pagination__pages">
                {pages.map((p) => (
                    <button
                        key={p}
                        className={`page-btn ${p === currentPage ? 'active' : ''}`}
                        onClick={() => onPageChange?.(p)}
                        type="button"
                    >
                        {p}
                    </button>
                ))}
            </div>
            <div className="pagination__summary">
                Tổng: {totalItems} sản phẩm
            </div>
            <div className="pagination__size">
                <select
                    className="select"
                    value={pageSize}
                    onChange={(e) => onPageSizeChange?.(Number(e.target.value))}
                >
                    {pageSizeOptions.map((n) => (
                        <option key={n} value={n}>{n} / page</option>
                    ))}
                </select>
            </div>
        </div>
    );
}
