import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "bootstrap/dist/css/bootstrap.min.css";
import { Component } from "react";

class App extends Component {

  state = {
    siteName: "My Shopping Store",
    products: [
      { id: 1, name: "cologne", price: 900, quantity: 2, image: "/products/cologne.jpg" },
      { id: 2, name: "iWatch", price: 600, quantity: 1, image: "/products/iwatch.jpg" },
      { id: 3, name: "Mug", price: 120, quantity: 3, image: "/products/mug.jpg" },
      { id: 4, name: "Wallet", price: 400, quantity: 4, image: "/products/wallet.jpg" }
    ]
  };

  increaseQuantity = (product) => {
    const products = [...this.state.products];
    const index = products.indexOf(product);
    products[index].quantity++;
    this.setState({ products });
  };

  decreaseQuantity = (product) => {
    const products = [...this.state.products];
    const index = products.indexOf(product);
    if (products[index].quantity > 0) {
      products[index].quantity--;
    }
    this.setState({ products });
  };

  addToCart = (product) => {
    const products = [...this.state.products];
    const index = products.indexOf(product);
    products[index].quantity++;
    this.setState({ products });
  };

  removeFromCart = (product) => {
    const products = [...this.state.products];
    const index = products.indexOf(product);
    products[index].quantity = 0;
    this.setState({ products });
  };

  resetCart = () => {
    const products = this.state.products.map(p => ({ ...p, quantity: 0 }));
    this.setState({ products });
  };

  render() {

    const totalQuantity = this.state.products
      .map(p => p.quantity)
      .reduce((total, qty) => total + qty, 0);

    const totalPrice = this.state.products
      .map(p => p.price * p.quantity)
      .reduce((total, price) => total + price, 0);

    return (
      <div className="container mt-4">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>{this.state.siteName}</h2>
          <div className="d-flex align-items-center">
            <FontAwesomeIcon icon={faShoppingCart} size="lg" />
            <span className="badge bg-danger ms-2">{totalQuantity}</span>
            <span className="ms-3 fw-bold">${totalPrice.toLocaleString()}</span>
            <button className="btn btn-outline-danger ms-3" onClick={this.resetCart}>
              Reset All Cart
            </button>
          </div>
        </div>

        {/* Product List */}
        <div className="row">
          {this.state.products.map(product => (
            <div className="col-md-4 mb-4" key={product.id}>
              <div className="card">
                <img src={product.image} alt={product.name} className="card-img-top" />
                <div className="card-body text-center">
                  <h5>{product.name}</h5>
                  <p>Price: ${product.price}</p>
                  <p>Quantity: {product.quantity}</p>

                  {/* Buttons */}
                  <button className="btn btn-success me-2" onClick={() => this.increaseQuantity(product)}>
                    +
                  </button>

                  {/* Show − only if quantity > 0 */}
                  {product.quantity > 0 && (
                    <button className="btn btn-danger me-2" onClick={() => this.decreaseQuantity(product)}>
                      -
                    </button>
                  )}

                  <button className="btn btn-primary me-2" onClick={() => this.addToCart(product)}>
                    Add to Cart
                  </button>

                  {/* Show Remove only if quantity > 0 */}
                  {product.quantity > 0 && (
                    <button className="btn btn-warning" onClick={() => this.removeFromCart(product)}>
                      Remove from Cart
                    </button>
                  )}

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    );
  }
}

export default App;