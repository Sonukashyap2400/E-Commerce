import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { clearCart } from '../redux/slices/cartSlice'
import axios from 'axios'
import { toast } from 'react-toastify'

const Verify = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector(state => state.auth.token);
  const backendurl = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const urlParams = new URLSearchParams(window.location.search)
        const order_id = urlParams.get('order_id')

        if (!order_id) {
          toast.error('Invalid payment link')
          navigate('/cart')
          return
        }

        const response = await axios.post(
          backendurl + '/api/order/verifyrazorpay',
          { order_id },
          { headers: { token } }
        )

        if (response.data.success) {
          dispatch(clearCart());
          toast.success('Payment successful!')
          navigate('/order')
        } else {
          toast.error('Payment verification failed')
          navigate('/cart')
        }
      } catch (error) {
        toast.error('Payment verification failed')
        navigate('/cart')
      }
    }

    verifyPayment()
  }, [dispatch, navigate, token, backendurl])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-neutral-900 mx-auto mb-4"></div>
        <p className="text-xl text-neutral-700">Verifying payment...</p>
      </div>
    </div>
  )
}

export default Verify
