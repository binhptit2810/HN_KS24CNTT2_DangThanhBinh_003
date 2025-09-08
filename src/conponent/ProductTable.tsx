import type { Product } from '../types';

type Props = {
    products: Product[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
};
export default function ProductTable({ products, onToggle, onDelete }: Props) {
    return (
        <section className="card">
            <div className="card__title"> Danh sách sản phẩm</div>
            <div className="table-wrap">
                <table className="table">
                    <thead>
                        <tr>
                            <th style={{ width: '50%' }}>Tên sản phẩm</th>
                            <th>Giá</th>
                            <th>Trạng thái</th>
                            <th style={{ width: 160 }}>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="empty">Chưa có sản phẩm</td>
                            </tr>
                        ) : (
                            products.map((p) => (
                                <tr key={p.id}>
                                    <td className={!p.inStock ? 'muted' : ''}>{p.name}</td>
                                    <td className="price">{p.price.toLocaleString('vi-VN')} đ</td>
                                    <td>
                                        <span className={`badge ${p.inStock ? 'badge-success' : 'badge-danger'}`}>
                                            {p.inStock ? 'Còn hàng' : 'Hết hàng'}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="actions">
                                            <button className="btn btn-outline" onClick={() => onToggle(p.id)}>Đánh dấu</button>
                                            <button className="btn btn-danger" onClick={() => onDelete(p.id)}>Xóa</button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
