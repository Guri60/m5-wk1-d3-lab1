import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "bootstrap/dist/css/bootstrap.min.css";
import { Component } from "react";

class App extends Component {
  state = {
    siteName: "My Shopping Store",
    view: "shop", // shop | checkout
    isLoggedIn: false,
    user: null,
    products: [
      { id: 1, name: "cologne", price: 900, quantity: 2, image: "/products/cologne.jpg" },
      { id: 2, name: "iWatch", price: 600, quantity: 1, image: "/products/iwatch.jpg" },
      { id: 3, name: "Mug", price: 120, quantity: 3, image: "/products/mug.jpg" },
      { id: 4, name: "Wallet", price: 400, quantity: 4, image: "/products/wallet.jpg" }
    ]
  };

  componentDidMount() {
    window.fbAsyncInit = function () {
      window.FB.init({
        appId: "YOUR_FB_APP_ID",
        cookie: true,
        xfbml: true,
        version: "v18.0"
      });
    };

    const script = document.createElement("script");
    script.src = "https://connect.facebook.net/en_US/sdk.js";
    script.async = true;
    document.body.appendChild(script);
  }

  handleFBLogin = () => {
    window.FB.login(
      (response) => {
        if (response.authResponse) {
          window.FB.api("/me", { fields: "name,email" }, (userInfo) => {
            this.setState({
              isLoggedIn: true,
              user: userInfo
            });
          });
        }
      },
      { scope: "public_profile,email" }
    );
  };

  increaseQuantity = (product) => {
    const products = this.state.products.map((p) =>
      p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
    );
    this.setState({ products });
  };

  decreaseQuantity = (product) => {
    const products = this.state.products.map((p) =>
      p.id === product.id && p.quantity > 0
        ? { ...p, quantity: p.quantity - 1 }
        : p
    );
    this.setState({ products });
  };

  addToCart = (product) => {
    const products = this.state.products.map((p) =>
      p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
    );
    this.setState({ products });
  };

  removeFromCart = (product) => {
    const products = this.state.products.map((p) =>
      p.id === product.id ? { ...p, quantity: 0 } : p
    );
    this.setState({ products });
  };

  resetCart = () => {
    const products = this.state.products.map((p) => ({
      ...p,
      quantity: 0
    }));
    this.setState({ products });
  };

  renderCheckout = () => {
    const cartItems = this.state.products.filter((p) => p.quantity > 0);

    const totalPrice = cartItems.reduce(
      (total, p) => total + p.price * p.quantity,
      0
    );

    return (
      <div className="container mt-4">
        <h3>Checkout</h3>

        {!this.state.isLoggedIn && (
          <div className="alert alert-warning">
            Please login with Facebook to continue.
          </div>
        )}

        <ul className="list-group mb-3">
          {cartItems.map((item) => (
            <li
              key={item.id}
              className="list-group-item d-flex justify-content-between"
            >
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>${item.price * item.quantity}</span>
            </li>
          ))}
        </ul>

        <h4>Total: ${totalPrice.toLocaleString()}</h4>

        <button
          className="btn btn-secondary me-2"
          onClick={() => this.setState({ view: "shop" })}
        >
          Back to Shop
        </button>

        <button
          className="btn btn-success"
          disabled={!this.state.isLoggedIn}
        >
          Place Order
        </button>
      </div>
    );
  };

  render() {
    const totalQuantity = this.state.products.reduce(
      (total, p) => total + p.quantity,
      0
    );

    const totalPrice = this.state.products.reduce(
      (total, p) => total + p.price * p.quantity,
      0
    );

    // 👉 Switch to checkout screen
    if (this.state.view === "checkout") {
      return this.renderCheckout();
    }

    return (
      <div className="container mt-4">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>{this.state.siteName}</h2>

          <div className="d-flex align-items-center">
            <FontAwesomeIcon icon={faShoppingCart} size="lg" />

            <span className="badge bg-danger ms-2">
              {totalQuantity}
            </span>

            <span className="ms-3 fw-bold">
              ${totalPrice.toLocaleString()}
            </span>

            <button
              className="btn btn-outline-danger ms-3"
              onClick={this.resetCart}
            >
              Reset All Cart
            </button>

            {/* ✅ Checkout button only if cart not empty */}
            {totalQuantity > 0 && (
              <button
                className="btn btn-success ms-3"
                onClick={() => this.setState({ view: "checkout" })}
              >
                Checkout
              </button>
            )}

            {/* ✅ Facebook Login */}
            {!this.state.isLoggedIn ? (
              <button
                className="btn btn-primary ms-3"
                onClick={this.handleFBLogin}
              >
                Login with Facebook
              </button>
            ) : (
              <span className="ms-3">
                Welcome, {this.state.user.name}
              </span>
            )}
          </div>
        </div>

        {/* Product List */}
        <div className="row">
          {this.state.products.map((product) => (
            <div className="col-md-4 mb-4" key={product.id}>
              <div className="card">
                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top"
                />

                <div className="card-body text-center">
                  <h5>{product.name}</h5>
                  <p>Price: ${product.price}</p>
                  <p>Quantity: {product.quantity}</p>

                  <button
                    className="btn btn-success me-2"
                    onClick={() => this.increaseQuantity(product)}
                  >
                    +
                  </button>

                  {product.quantity > 0 && (
                    <button
                      className="btn btn-danger me-2"
                      onClick={() => this.decreaseQuantity(product)}
                    >
                      -
                    </button>
                  )}

                  <button
                    className="btn btn-primary me-2"
                    onClick={() => this.addToCart(product)}
                  >
                    Add to Cart
                  </button>

                  {product.quantity > 0 && (
                    <button
                      className="btn btn-warning"
                      onClick={() => this.removeFromCart(product)}
                    >
                      Remove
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
