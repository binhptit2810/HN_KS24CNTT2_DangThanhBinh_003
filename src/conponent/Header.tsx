import { CodeSandboxOutlined } from "@ant-design/icons"


export default function Header() {
    return (
        <header className="header" >
            <div className="header__icon" aria-hidden><CodeSandboxOutlined /></div>
            <h1 className="header__title">Quản lý sản phẩm</h1>
        </header>
    )
}