import { useLocalStorage } from '@uidotdev/usehooks'
import React, { useEffect, useState } from 'react'

function Dashboard() {
    const [user, setUser] = useLocalStorage('user', null)
    const [orders, setOrders] = useLocalStorage('orders', [])
    const [userOrders, setUserOrders] = useState()
    const [selected, setSelected] = useState([])


    useEffect(() => {
        setUserOrders(orders.filter(order => order.email == user.email))
    }, [])

    return (
  <div className="container mx-auto px-4 py-10">
    <div className="rounded-3xl border border-gray-200 bg-gradient-to-r from-slate-50 to-white shadow-sm p-6 flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>

        <p className="text-sm text-gray-600">
          {user?.fullname || 'Guest'} · {user?.email}
        </p>
      </div>

      

    
      <div className="h-14 w-14 rounded-2xl bg-gray-900 text-white grid place-items-center text-lg font-semibold">
        {
          (user?.fullname || 'U')
            .trim()
            .split(' ')
            .map(s => s[0])
            .slice(0, 2)
            .join('')
            .toUpperCase()
        }
      </div>
    </div>

  
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="text-sm text-gray-500">Total orders</div>
        <div className="mt-1 text-3xl font-semibold">
          {userOrders?.length ?? 0}
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="text-sm text-gray-500">Total items</div>
        <div className="mt-1 text-3xl font-semibold">
          {(userOrders || []).reduce((sum, o) =>
            sum + (o?.items || [])
              .filter(x => Object.keys(x || {}).length)
              .reduce((a, it) => a + Number(it?.qty || 0), 0)
          , 0)}
        </div>
      </div>

      

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="text-sm text-gray-500">Unique drinks</div>
        <div className="mt-1 text-3xl font-semibold">
          {(() => {
            const set = new Set(
              (userOrders || []).flatMap(o =>
                (o?.items || [])
                  .filter(x => Object.keys(x || {}).length)
                  .map(it => String(it?.idDrink || it?.idDrink || ''))
              )
            )
            return set.size
          })()}
        </div>
      </div>
    </div>

    <div className="mt-8">
      {userOrders?.length > 0 ? (
        <div className="space-y-6">
          {userOrders.map((order, idx) => {
            const cleanItems = (order?.items || []).filter(x => Object.keys(x || {}).length)
            const orderTotal = cleanItems.reduce((sum, it) =>
              sum + (Number(it?.idDrink || it?.idMeal || 0) / 1000) * Number(it?.qty || 0)
            , 0)

            return (
              <article
                key={idx}
                className="rounded-2xl border border-gray-200 bg-white shadow-sm p-5"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {order.fullname}
                    </h3>
                    <p className="text-sm text-gray-600">{order.email}</p>
                    <div className="mt-1 text-sm text-gray-600">
                      <span className="inline-flex items-center gap-1 mr-3">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.86.33 1.7.62 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.58-1.14a2 2 0 0 1 2.11-.45c.8.29 1.64.5 2.5.62A2 2 0 0 1 22 16.92z"/>
                        </svg>
                        {order.phone}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0Z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        {order.address}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm text-gray-500">Order total</div>
                    <div className="text-2xl font-semibold tabular-nums">
                      {orderTotal.toFixed(2)}
                    </div>
                    <div className="mt-1 text-xs text-gray-500">
                      {cleanItems.length} item{cleanItems.length === 1 ? '' : 's'}
                    </div>
                  </div>
                </div>

                {/* Items */}
                <div className="mt-5 rounded-xl border border-gray-200 overflow-hidden">
                  {cleanItems.length ? (
                    <ul className="divide-y divide-gray-200">
                      {cleanItems.map(it => {
                        const name = it?.strDrink || it?.strMeal || 'Unknown item'
                        const thumb = it?.strDrinkThumb || it?.strMealThumb || ''
                        const qty = Number(it?.qty || 0)
                        const unit = Number(it?.idDrink || it?.idMeal || 0) / 1000
                        const line = unit * qty

                        return (
                          <li key={String(it?.idDrink || it?.idMeal)} className="flex items-center justify-between gap-4 p-4">
                            <div className="flex items-center gap-3 min-w-0">
                              <div>hi</div>
                              {thumb ? (
                                <img src={thumb} alt={name} className="h-12 w-12 rounded-lg object-cover border" />
                              ) : (
                                <div className="h-12 w-12 rounded-lg bg-gray-100 grid place-items-center text-xs text-gray-500">
                                  N/A
                                </div>
                              )}
                              <div className="min-w-0">
                                <div className="font-medium text-gray-900 truncate">{name}</div>
                                <div className="text-xs text-gray-500">Qty: {qty}</div>
                              </div>
                            </div>

                            <div className="text-right tabular-nums">
                              <div className="text-sm text-gray-600">{unit.toFixed(2)}</div>
                              <div className="font-semibold">{line.toFixed(2)}</div>
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  ) : (
                    <div className="p-6 text-center text-sm text-gray-500">No items in this order.</div>
                  )}
                </div>
              </article>
            )
          })}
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
          <h3 className="font-medium">0 orders</h3>
          <p className="text-sm text-gray-500">When you place an order, it will appear here.</p>
        </div>
      )}
    </div>
  </div>
)

}

export default Dashboard