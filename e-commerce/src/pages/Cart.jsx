import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { state, dispatch } = useContext(CartContext);

  const subtotal = state.cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const deliveryCharges = state.cart.length > 0 ? 150 : 0;
  const platformFee = state.cart.length > 0 ? 12 : 0;
  const discount = subtotal * 0.05;

  const totalPayable = subtotal + deliveryCharges + platformFee - discount;

  const navigate = useNavigate();

  if (state.cart.length === 0) {
    return (
      <div className="container text-center py-5">
        <h3>Your cart is empty!</h3>
        <p>Add some products to continue shopping.</p>
        <button
          className="btn btn-outline-primary mt-3"
          onClick={() => navigate("/dashboard/products")}
        >
          ← Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <button
        className="btn btn-outline-primary mt-3"
        onClick={() => navigate("/dashboard/products")}
      >
        ← Continue Shopping
      </button>
      <h2 className="mb-4">Shopping Cart</h2>

      <div className="row">
        {/* Cart Products */}
        <div className="col-lg-8">
          {state.cart.map((item) => (
            <div className="card mb-3" key={item.id}>
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-3 col-md-2">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="img-fluid"
                      style={{
                        height: "100px",
                        objectFit: "contain",
                      }}
                    />
                  </div>

                  <div className="col-9 col-md-4">
                    <h6>{item.title}</h6>
                    <p className="text-primary">${item.price}</p>
                  </div>

                  <div className="col-md-4 mt-3 mt-md-0">
                    <div className="d-flex align-items-center gap-2">
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          dispatch({
                            type: "DECREASE_QUANTITY",
                            payload: item.id,
                          })
                        }
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          dispatch({
                            type: "INCREASE_QUANTITY",
                            payload: item.id,
                          })
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="col-md-2 mt-3 mt-md-0">
                    <strong>${(item.price * item.quantity).toFixed(2)}</strong>

                    <button
                      className="btn btn-link text-danger d-block p-0"
                      onClick={() =>
                        dispatch({
                          type: "REMOVE_FROM_CART",
                          payload: item.id,
                        })
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="mb-3">Order Summary</h5>

              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span>Delivery Charges</span>
                <span>${deliveryCharges.toFixed(2)}</span>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span>Platform Fee</span>
                <span>${platformFee.toFixed(2)}</span>
              </div>

              <div className="d-flex justify-content-between mb-2 text-success">
                <span>Discount (5%)</span>
                <span>-${discount.toFixed(2)}</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between">
                <strong>Total Payable</strong>
                <strong className="text-primary">
                  ${totalPayable.toFixed(2)}
                </strong>
              </div>

              <button className="btn btn-primary w-100 mt-3">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
