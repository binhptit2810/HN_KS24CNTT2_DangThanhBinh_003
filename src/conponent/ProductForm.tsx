import { useState } from 'react';
import type { NewProductInput } from '../types';
import { PlusCircleFilled } from '@ant-design/icons';
type Props = {
    onAdd: (input: NewProductInput) => void;
};
export default function ProductForm({ onAdd }: Props) {
    const [name, setName] = useState('');
    const [price, setPrice] = useState<number | ''>('');
    const [inStock, setInStock] = useState(true);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || price === '' || price < 0) return;
        onAdd({ name: name.trim(), price: Number(price), inStock })
        setName('')
        setPrice('')
        setInStock(true)
    };

    return (
        <section className="card">
            <div className="card__title"><PlusCircleFilled /> Thêm sản phẩm mới</div>
            <form onSubmit={handleSubmit} className="form">
                <input
                    className="input"
                    placeholder="Tên sản phẩm"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <div className="input-group">
                    <input
                        className="input input--with-suffix"
                        placeholder="Giá"
                        type="number"
                        min={0}
                        value={price}
                        onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
                    />
                    <span className="input-suffix">đ</span>
                </div>
                <label className="checkbox">
                    <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
                    <span>Còn hàng</span>
                </label>
                <button type="submit" className="btn btn-primary">Thêm</button>
            </form>
        </section>
    );
}
