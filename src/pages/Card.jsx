import React, { useState } from 'react'
import { useLocalStorage } from '@uidotdev/usehooks'
import { useNavigate } from 'react-router-dom'

function Card() {
  const [card, setCard] = useLocalStorage('card', [])
  const [user, setUser] = useLocalStorage("user", null)
  const [orders, setOrders] = useLocalStorage("orders", [])
  const [selected, setSelected] = useState([])

  const navigate = useNavigate()

  const handleDecQty = event => {
    const id = event.target.getAttribute('item-id') 
    setCard([...card.map(item => {
      if(item.idDrink == id) {
        if(item.qty <=1) {
          return {}
        } else {
          return {... item, qty: item.qty -1 }
        }
      } else {
        return item
      }
    })])
  }

  const handleIncQty = event => {
    const id = event.target.getAttribute('item-id')
    setCard([...card.map(item => (item.idDrink == id) ? {...item, qty: item.qty +1} : item)])
  }

  const handleCheckout = event => {
    event.preventDefault()

    const data = event.target.elements

    const order = {
      email : user?.email,
      fullname : data.fullname.value,
      phone : data.phone.value,
      address : data.address.value,
      items: card
    }

    if(orders?.length > 0) {
      setOrders([...orders, order])
    } else {
      setOrders([order])
    }
    setCard([])

    alert('Order was completed! We will redirect you to the dashboard.')
    navigate('/dashboard')
  }

  const handleSelected = (id) => {
    setSelected(previous => previous.includes(id) ? previous.filter(d => d !== id)
    : [...previous, id]
  )
  }

  const handleDeleteSelected = () => {
    if(!selected.length) {
      alert("Nuk ke zgjedh")
      return
    }
    const deleted = card.filter(item => !selected.includes(item.idDrink))
    setCard(deleted)
    setSelected([])
    alert('Produktet jane fshire ')
  }

  return (
  <div className="container mx-auto px-4 py-10">
    <div className="mb-6">
      <h1 className="text-3xl font-semibold tracking-tight">Your cart</h1>
      <p className="text-sm text-gray-500">
        {Array.isArray(card) ? card.filter(x => Object.keys(x||{}).length).length : 0} items
      </p>
    </div>

    {/* Cart */}
    {card?.length > 0 ? (
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  
                  <th className="px-4 py-3 text-left w-16">#</th>
                  <th className="px-4 py-3 text-left">Title</th>
                  <th className="px-4 py-3 text-center w-40">Qty</th>
                  <th className="px-4 py-3 text-right w-28">Price</th>
                  <th className="px-4 py-3 text-right w-32">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {card.map(item =>
                  Object.keys(item || {}).length > 0 ? (
                    <tr key={item.idDrink} className="align-middle">
                      <td className="px-4 py-3 text-left w-16"><input type='checkbox' checked={selected.includes(item.idDrink)} onChange={() => handleSelected(item.idDrink)} /></td>
                      <td className="px-4 py-3 text-gray-500">#{item.idDrink}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {item.strDrinkThumb ? (
                            <img src={item.strDrinkThumb} alt={item.strDrink} className="h-10 w-10 rounded-lg object-cover border"/>
                          ) : (
                            <div className="h-10 w-10 rounded-lg bg-gray-100 grid place-items-center text-xs text-gray-500">
                              N/A
                            </div>
                          )}
                          <div className="font-medium text-gray-900">{item.strDrink}</div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button item-id={item.idDrink} onClick={handleDecQty} className="h-8 w-8 rounded-lg bg-gray-900 text-white grid place-items-center hover:bg-black" aria-label="Decrease">
                            –
                          </button>
                          <span className="w-8 text-center font-medium">{item.qty}</span>
                          <button item-id={item.idDrink} onClick={handleIncQty} className="h-8 w-8 rounded-lg bg-gray-900 text-white grid place-items-center hover:bg-black" aria-label="Increase">
                            +
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">
                        {(Number(item.idDrink) / 1000).toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold tabular-nums">
                        {((Number(item.idDrink) / 1000) * Number(item.qty || 0)).toFixed(2)}
                      </td>
                    </tr>
                  ) : null
                )}
              </tbody>

              {/* Footer total */}
              <tfoot className="bg-gray-50">
                <tr>
                  <td colSpan={4} className="px-4 py-3 text-right font-medium text-gray-600">
                    Subtotal
                  </td>
                  <td className="px-4 py-3 text-right font-semibold">
                    {card.filter(x => Object.keys(x||{}).length)
                      .reduce((sum, it) =>
                          sum + (Number(it?.idDrink || 0) / 1000) * Number(it?.qty || 0), 0).toFixed(2)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Checkout / Summary */}
        <div className="md:col-span-1">
          <div className="sticky top-6 space-y-6">
            {/* Order summary card */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold">Order summary</h3>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Items</span>
                  <span className="font-medium">
                    {card.filter(x => Object.keys(x||{}).length).length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">
                    {card.filter(x => Object.keys(x||{}).length)
                      .reduce(
                        (sum, it) =>
                          sum + (Number(it?.idDrink || 0) / 1000) * Number(it?.qty || 0), 0).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {card.length > 0 && (
              <div>
              <button onClick={handleDeleteSelected}>
              Delete Selected
              </button>
              </div>
            )}

            {/* Checkout form (vetëm kur je loguar) */}
            {(card?.length && user != null) > 0 ? (
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold">Checkout</h3>
                <form className="mt-4 space-y-3" onSubmit={handleCheckout}>
                  <div className="flex gap-3">
                    <input type="text" name="fullname" className="w-1/2 rounded-xl border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="Full name"/>
                    <input type="tel" name="phone" className="w-1/2 rounded-xl border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="Phone number"/>
                  </div>
                  <textarea name="address" className="w-full min-h-24 rounded-xl border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="Delivery address"/>
                  <button type="submit" className="w-full rounded-xl bg-gray-900 text-white py-2.5 text-sm font-medium transition hover:bg-black">
                    Place order
                  </button>
                </form>
              </div>
            ) : (
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm text-sm text-gray-600">
                Please sign in to proceed to checkout.
              </div>
            )}
          </div>
        </div>
      </div>
    ) : (
      // Empty state
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
        <div className="mx-auto mb-3 grid h-10 w-10 place-content-center rounded-full bg-gray-100">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6h15l-1.5 9H7.5L6 6Z" />
            <circle cx="9" cy="20" r="1" />
            <circle cx="18" cy="20" r="1" />
          </svg>
        </div>
        <h3 className="font-medium">Cart is empty</h3>
        <p className="text-sm text-gray-500">Add some drinks to get started.</p>
      </div>
    )}
  </div>


)

}

export default Card