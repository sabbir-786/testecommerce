import img from "../../assets/account.jpg";
import { useDispatch, useSelector } from "react-redux";
// import UserCartItemsContent from "@/components/shopping-view/cart-items-content";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
// import { createNewOrder } from "@/store/shop/order-slice";
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { ArrowLeft, CreditCard, Shield, CheckCircle, MapPin, Package, Truck, Clock } from 'lucide-react';
import { createNewOrder } from "@/store/shopOrderSlice";
import Address from "@/components/shop/address";
import { useSonner } from "sonner";

// Initialize Stripe (replace with your publishable key)
const stripePromise = loadStripe('pk_test_51RLmeMPEOa05L6RCYWHnRqN7WWN9ubCt7LPvc3Wa0hbh6z8kU8X95Fr6l0K2ccF18XxF7ABj08N0kIFkqGQjvjXG00OZ89WHdg');

// Stripe Payment Form Component
function StripePaymentForm({ orderData, totalAmount, onPaymentSuccess, onPaymentError }) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    setIsProcessing(true);

    try {
      // Create order and get client secret
      const orderResponse = await dispatch(createNewOrder(orderData)).unwrap();

      console.log('Order Response:', orderResponse);

      if (!orderResponse.success) {
        throw new Error('Failed to create order');
      }

      const { clientSecret, orderId } = orderResponse;

      // Confirm payment with Stripe
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        }
      });

      if (result.error) {
        onPaymentError(result.error.message);
      } else {
        // Payment successful, capture it on the backend
        const captureResponse = await fetch('http://localhost:5000/api/shop/order/capture', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            paymentId: result.paymentIntent.id,
            orderId: orderId
          })
        });

        const captureData = await captureResponse.json();

        if (captureData.success) {
          onPaymentSuccess(captureData.data);
        } else {
          onPaymentError(captureData.message || 'Payment capture failed');
        }
      }
    } catch (error) {
      console.error('Payment error:', error);
      onPaymentError(error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Payment Methods Header */}
      <div className="pb-4 border-b border-gray-100">
        <h3 className="flex items-center text-lg font-semibold text-gray-900">
          <CreditCard className="w-5 h-5 mr-2 text-pink-600" />
          Payment Method
        </h3>
        <p className="mt-1 text-sm text-gray-600">Choose your preferred payment method</p>
      </div>

      {/* Payment Options */}
      <div className="space-y-3">
        {/* Credit/Debit Card - Selected */}
        <div className="p-4 border-2 border-pink-200 rounded-lg bg-pink-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="flex items-center justify-center w-4 h-4 mr-3 bg-pink-600 border-2 border-pink-600 rounded-full">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <CreditCard className="w-5 h-5 mr-2 text-pink-600" />
              <span className="font-medium text-gray-900">Credit/Debit Card</span>
            </div>
            <div className="flex items-center px-2 py-1 text-xs text-green-600 bg-green-100 rounded">
              <Shield className="w-3 h-3 mr-1" />
              SECURE
            </div>
          </div>
        </div>

        {/* Other Payment Options - Disabled for demo */}
        <div className="p-4 border border-gray-200 rounded-lg bg-gray-50 opacity-60">
          <div className="flex items-center">
            <div className="w-4 h-4 mr-3 border-2 border-gray-300 rounded-full"></div>
            <Package className="w-5 h-5 mr-2 text-gray-400" />
            <span className="text-gray-500">Cash on Delivery</span>
            <span className="ml-auto text-xs text-gray-400">Available for eligible orders</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="p-4 bg-white border border-gray-200 rounded-lg">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Card Details
          </label>
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#374151',
                  fontFamily: 'system-ui, sans-serif',
                  '::placeholder': {
                    color: '#9CA3AF',
                  },
                },
                invalid: {
                  color: '#EF4444',
                },
              },
            }}
          />
        </div>

        <div className="flex items-start p-3 border border-yellow-200 rounded-lg bg-yellow-50">
          <Shield className="w-4 h-4 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-yellow-800">
            <p className="font-medium">100% Secure Payment</p>
            <p>Your card details are encrypted and secure. We don't store your card information.</p>
          </div>
        </div>

        <Button
          type="submit"
          disabled={!stripe || isProcessing}
          className={`
            w-full h-12 font-semibold rounded-lg transition-all duration-200
            ${isProcessing
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-pink-600 hover:bg-pink-700 shadow-md hover:shadow-lg'
            }
            text-white
          `}
        >
          {isProcessing ? (
            <div className="flex items-center justify-center">
              <div className="w-4 h-4 mr-2 border-2 border-white rounded-full animate-spin border-t-transparent"></div>
              Processing...
            </div>
          ) : (
            `Pay ₹${totalAmount}`
          )}
        </Button>
      </form>
    </div>
  );
}

function ShoppingCheckout() {
  const { cartItems } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
  const [paymentStep, setPaymentStep] = useState('address');
  const [orderCompleted, setOrderCompleted] = useState(false);
  const { toast } = useSonner();

  // Debug logs
  useEffect(() => {
    console.log("Cart Items:", cartItems);
    console.log("User:", user);
  }, [cartItems, user]);

  // Safe access to cart items - handle the actual structure from your log
  const cartItemsArray = cartItems?.items || [];

  const totalCartAmount = cartItemsArray.length > 0
    ? cartItemsArray.reduce(
      (sum, currentItem) => {
        const price = currentItem?.salePrice > 0 ? currentItem?.salePrice : currentItem?.price;
        return sum + (price * currentItem?.quantity);
      },
      0
    )
    : 0;

  const handleProceedToPayment = () => {
    console.log("Proceeding to payment...");
    console.log("Cart items array:", cartItemsArray);
    console.log("Selected address:", currentSelectedAddress);

    if (cartItemsArray.length === 0) {
      toast({
        title: "Your cart is empty. Please add items to proceed",
        variant: "destructive",
      });
      return;
    }

    if (!currentSelectedAddress) {
      toast({
        title: "Please select one address to proceed.",
        variant: "destructive",
      });
      return;
    }

    setPaymentStep('payment');
  };

  const orderData = {
    userId: user?.id,
    cartId: cartItems?._id,
    cartItems: cartItemsArray.map((singleCartItem) => ({
      productId: singleCartItem?.productId,
      title: singleCartItem?.title,
      image: singleCartItem?.image,
      price: singleCartItem?.salePrice > 0 ? singleCartItem?.salePrice : singleCartItem?.price,
      quantity: singleCartItem?.quantity,
    })),
    addressInfo: {
      addressId: currentSelectedAddress?._id,
      address: currentSelectedAddress?.address,
      city: currentSelectedAddress?.city,
      pincode: currentSelectedAddress?.pincode,
      phone: currentSelectedAddress?.phone,
      notes: currentSelectedAddress?.notes,
    },
    orderStatus: "pending",
    paymentMethod: "stripe",
    paymentStatus: "pending",
    totalAmount: totalCartAmount,
    orderDate: new Date(),
    orderUpdateDate: new Date(),
    paymentId: "",
  };

  const handlePaymentSuccess = (orderData) => {
    toast({
      title: "Payment successful!",
      description: "Your order has been placed successfully.",
    });
    setOrderCompleted(true);
    // Clear the current order from session storage
    sessionStorage.removeItem("currentOrderId");
    // Redirect to orders page or success page
    setTimeout(() => {
      window.location.href = '/shop/account';
    }, 2000);
  };

  const handlePaymentError = (error) => {
    toast({
      title: "Payment failed",
      description: error,
      variant: "destructive",
    });
    setPaymentStep('address'); // Go back to address step
  };

  if (orderCompleted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50">
        <div className="w-full max-w-md p-8 text-center bg-white shadow-lg rounded-2xl">
          <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Order Placed Successfully!</h2>
          <p className="mb-4 text-gray-600">Thank you for shopping with us. Your order will be delivered soon.</p>
          <div className="p-4 mb-6 border border-green-200 rounded-lg bg-green-50">
            <div className="flex items-center text-green-800">
              <Truck className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">Expected delivery: 3-5 business days</span>
            </div>
          </div>
          <div className="flex items-center justify-center text-sm text-gray-500">
            <div className="w-4 h-4 mr-2 border-2 border-gray-300 rounded-full animate-spin border-t-pink-600"></div>
            Redirecting to your orders...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl px-4 py-4 mx-auto">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900">Checkout</h1>
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="w-4 h-4 mr-1" />
              Secure Checkout
            </div>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl px-4 py-4 mx-auto">
          <div className="flex items-center justify-center space-x-8">
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${paymentStep === 'address' ? 'bg-pink-600 text-white' : 'bg-green-600 text-white'
                }`}>
                {paymentStep === 'payment' ? <CheckCircle className="w-5 h-5" /> : '1'}
              </div>
              <span className={`ml-2 text-sm font-medium ${paymentStep === 'address' ? 'text-pink-600' : 'text-green-600'
                }`}>Address</span>
            </div>
            <div className={`h-0.5 w-16 ${paymentStep === 'payment' ? 'bg-pink-600' : 'bg-gray-300'}`}></div>
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${paymentStep === 'payment' ? 'bg-pink-600 text-white' : 'bg-gray-300 text-gray-600'
                }`}>
                2
              </div>
              <span className={`ml-2 text-sm font-medium ${paymentStep === 'payment' ? 'text-pink-600' : 'text-gray-600'
                }`}>Payment</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl px-4 py-6 mx-auto">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {paymentStep === 'address' ? (
              <div className="bg-white border border-gray-100 shadow-sm rounded-xl">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <MapPin className="w-5 h-5 mr-2 text-pink-600" />
                    <h2 className="text-lg font-semibold text-gray-900">Delivery Address</h2>
                  </div>
                  <Address
                    selectedId={currentSelectedAddress}
                    setCurrentSelectedAddress={setCurrentSelectedAddress}
                  />
                </div>
              </div>
            ) : (
              <div className="bg-white border border-gray-100 shadow-sm rounded-xl">
                <div className="p-6">
                  <button
                    onClick={() => setPaymentStep('address')}
                    className="flex items-center mb-4 font-medium text-pink-600 hover:text-pink-700"
                  >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Back to Address
                  </button>
                  <Elements stripe={stripePromise}>
                    <StripePaymentForm
                      orderData={orderData}
                      totalAmount={totalCartAmount.toFixed(2)}
                      onPaymentSuccess={handlePaymentSuccess}
                      onPaymentError={handlePaymentError}
                    />
                  </Elements>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky bg-white border border-gray-100 shadow-sm rounded-xl top-6">
              <div className="p-6">
                <h3 className="flex items-center mb-4 text-lg font-semibold text-gray-900">
                  <Package className="w-5 h-5 mr-2 text-pink-600" />
                  Order Summary
                </h3>

                {/* Items */}
                <div className="mb-4 space-y-3 overflow-y-auto max-h-64">
                  {cartItemsArray.length > 0 ? (
                    cartItemsArray.map((item, index) => (
                      <div key={`${item.productId}-${index}`} className="p-3 border border-gray-100 rounded-lg">
                        <UserCartItemsContent cartItem={item} />
                      </div>
                    ))
                  ) : (
                    <div className="py-8 text-center">
                      <Package className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                      <p className="text-gray-500">Your cart is empty</p>
                    </div>
                  )}
                </div>

                {cartItemsArray.length > 0 && (
                  <>
                    {/* Price Breakdown */}
                    <div className="pt-4 space-y-2 border-t border-gray-100">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="text-gray-900">₹{totalCartAmount.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Delivery</span>
                        <span className="font-medium text-green-600">FREE</span>
                      </div>
                      <div className="pt-2 border-t border-gray-100">
                        <div className="flex justify-between text-lg font-semibold">
                          <span className="text-gray-900">Total</span>
                          <span className="text-pink-600">₹{totalCartAmount.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Delivery Info */}
                    <div className="p-3 mt-4 border border-green-200 rounded-lg bg-green-50">
                      <div className="flex items-center text-sm text-green-800">
                        <Truck className="w-4 h-4 mr-2" />
                        <span className="font-medium">Free delivery on orders above ₹499</span>
                      </div>
                    </div>

                    {paymentStep === 'address' && (
                      <Button
                        onClick={handleProceedToPayment}
                        className="w-full h-12 mt-6 font-semibold text-white transition-all duration-200 bg-pink-600 rounded-lg shadow-md hover:bg-pink-700 hover:shadow-lg"
                      >
                        Continue to Payment
                      </Button>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="p-4 mt-4 bg-white border border-gray-100 shadow-sm rounded-xl">
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <Shield className="w-4 h-4 mr-2 text-green-600" />
                  100% Secure payments
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Truck className="w-4 h-4 mr-2 text-blue-600" />
                  Free & fast delivery
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Package className="w-4 h-4 mr-2 text-purple-600" />
                  Easy returns & refunds
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShoppingCheckout;