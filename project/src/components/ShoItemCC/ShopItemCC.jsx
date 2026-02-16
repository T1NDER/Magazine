import React from "react";

export class ShopItemCC extends React.Component {
    render() {
        const { items } = this.props;

        return (
            <div className="main-content">
            <h2>{items.brand}</h2>
            <h1>{items.title}</h1>
            <h3>{items.description}</h3>
            <div className="description">{items.descriptionFull}</div>
            <div className="highlight-window mobile">
                <div className="highlight-overplay"></div>
            </div>
            <hr />
            <div className="divider"></div>
            <div className="purchase-info">
                <div className="price">{items.price.toFixed(2)} ₽</div>
                <button className="btn">Добавить в корзину</button>
            </div>
        </div>
        )   
    };
};