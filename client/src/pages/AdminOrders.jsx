
import React, { useMemo, useState } from "react";
import {
  Search,
  Download,
  Plus,
  CalendarDays,
  ShoppingBag,
  Clock,
  Package,
  CheckCircle2,
  ChevronDown,
  UserRound,
  Bell,
} from "lucide-react";

const ordersData = [
  {
    id: "#SS76098586",
    date: "28 Nov 2026",
    customer: "alok",
    phone: "8287417065",
    total: 59999,
    items: 1,
    status: "Pending",
  },
  {
    id: "#SS75063451",
    date: "28 Nov 2026",
    customer: "Aaditya Sharma",
    phone: "8287417065",
    total: 119998,
    items: 2,
    status: "Pending",
  },
  {
    id: "#SS74176147",
    date: "28 Nov 2026",
    customer: "Aaditya Sharma",
    phone: "8287417065",
    total: 119998,
    items: 2,
    status: "Pending",
  },
  {
    id: "#SS72964000",
    date: "28 Nov 2026",
    customer: "Aaditya Sharma",
    phone: "8287417065",
    total: 119998,
    items: 2,
    status: "Pending",
  },
  {
    id: "#SS72940374",
    date: "28 Nov 2026",
    customer: "Aaditya Sharma",
    phone: "8287417065",
    total: 119998,
    items: 2,
    status: "Pending",
  },
  {
    id: "#SS72452507",
    date: "28 Nov 2026",
    customer: "Aaditya Sharma",
    phone: "8287417065",
    total: 123497,
    items: 3,
    status: "Delivered",
  },
  {
    id: "#SS71573553",
    date: "27 Nov 2026",
    customer: "Aaditya Sharma",
    phone: "8287417065",
    total: 127495,
    items: 5,
    status: "Pending",
  },
  {
    id: "#SS16637735",
    date: "26 Nov 2026",
    customer: "Aaditya Sharma",
    phone: "8287417065",
    total: 2499,
    items: 1,
    status: "Delivered",
  },
  {
    id: "#SS16544279",
    date: "26 Nov 2026",
    customer: "Aaditya Sharma",
    phone: "8287417065",
    total: 119998,
    items: 2,
    status: "Processing",
  },
  {
    id: "#SS16259696",
    date: "26 Nov 2026",
    customer: "Aaditya Sharma",
    phone: "8287417065",
    total: 119998,
    items: 2,
    status: "Cancelled",
  },
];

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  Processing: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
  Delivered: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  Cancelled: "bg-red-50 text-red-700 ring-1 ring-red-200",
};

export default function AdminOrders() {
  const [orders, setOrders] = useState(ordersData);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const totalRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.total, 0);

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      description: "All orders",
      icon: ShoppingBag,
      color: "text-violet-600",
      bg: "bg-violet-50",
    },
    {
      title: "Pending Orders",
      value: orders.filter((o) => o.status === "Pending").length,
      description: "Awaiting processing",
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      title: "Processing",
      value: orders.filter((o) => o.status === "Processing").length,
      description: "Being prepared",
      icon: Package,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Delivered",
      value: orders.filter((o) => o.status === "Delivered").length,
      description: "Successfully completed",
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ];

  const filters = ["All", "Pending", "Processing", "Delivered", "Cancelled"];

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesFilter =
        activeFilter === "All" || order.status === activeFilter;

      const matchesSearch =
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.customer.toLowerCase().includes(search.toLowerCase()) ||
        order.phone.includes(search);

      return matchesFilter && matchesSearch;
    });
  }, [orders, activeFilter, search]);

  const updateStatus = (orderId, newStatus) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  const exportOrders = () => {
    const csvContent = [
      ["Order ID", "Date", "Customer", "Phone", "Total", "Items", "Status"],
      ...filteredOrders.map((order) => [
        order.id,
        order.date,
        order.customer,
        order.phone,
        order.total,
        order.items,
        order.status,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "shopsphere-orders.csv";
    link.click();
  };

  return (
    <div className="admin-orders-page min-h-screen bg-[#f8fafc] text-slate-900">
      <main className="min-w-0">

        {/* TOP BAR */}
        <header className="flex h-[72px] items-center justify-between border-b border-slate-200 bg-white px-6 lg:px-8">
          <div className="relative w-full max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search orders, products, customers..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
            />
          </div>

          <div className="ml-5 flex items-center gap-5">
            <button className="relative text-slate-500 hover:text-slate-800">
              <Bell size={20} />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <button className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-700">
                A
              </div>
              <ChevronDown size={15} className="text-slate-400" />
            </button>
          </div>
        </header>

        {/* CONTENT */}
        <div className="mx-auto w-full max-w-[1600px] px-5 py-7 lg:px-8">

          {/* PAGE HEADING */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Orders
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Manage, track and process your customer orders.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={exportOrders}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                <Download size={16} />
                Export
              </button>

              <button className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-violet-700">
                <Plus size={16} />
                Create Order
              </button>
            </div>
          </div>

          {/* FILTER / REVENUE */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm">
              <CalendarDays size={16} />
              All time
              <ChevronDown size={14} />
            </button>

            <div className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm shadow-sm">
              <span className="text-slate-500">Revenue:</span>
              <span className="ml-2 font-semibold text-slate-900">
                {formatPrice(totalRevenue)}
              </span>
            </div>
          </div>

          {/* STAT CARDS */}
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="stat-card rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {stat.title}
                      </p>

                      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                        {stat.value}
                      </h2>

                      <p className="mt-1 text-sm text-slate-500">
                        {stat.description}
                      </p>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.bg}`}>
                      <Icon size={20} className={stat.color} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ORDERS TABLE CARD */}
          <section className="orders-table-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* TABLE TOOLBAR */}
            <div className="flex flex-col gap-4 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-1">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                      activeFilter === filter
                        ? "bg-violet-100 text-violet-700"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search orders..."
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                />
              </div>
            </div>

            {/* TABLE */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] border-collapse text-left">
                <thead className="bg-slate-50">
                  <tr>
                    {[
                      "Order",
                      "Date",
                      "Customer",
                      "Total",
                      "Items",
                      "Status",
                      "Action",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="whitespace-nowrap border-b border-slate-200 px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-slate-100 transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4">
                        <span className="font-semibold text-violet-700">
                          {order.id}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-500">
                        {order.date}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
                            {order.customer.charAt(0).toUpperCase()}
                          </div>

                          <div>
                            <p className="font-semibold text-slate-800">
                              {order.customer}
                            </p>

                            <p className="text-xs text-slate-500">
                              {order.phone}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-900">
                        {formatPrice(order.total)}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-500">
                        {order.items} {order.items === 1 ? "item" : "items"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[order.status]}`}
                        >
                          {order.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateStatus(order.id, e.target.value)
                          }
                          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
                        >
                          <option>Pending</option>
                          <option>Processing</option>
                          <option>Delivered</option>
                          <option>Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}

                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan="7" className="py-16 text-center">
                        <div className="flex flex-col items-center">
                          <Search
                            size={32}
                            className="mb-3 text-slate-300"
                          />

                          <p className="font-medium text-slate-700">
                            No orders found
                          </p>

                          <p className="mt-1 text-sm text-slate-500">
                            Try changing your search or filter.
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* FOOTER */}
            <div className="flex flex-col gap-2 border-t border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-slate-700">
                  {filteredOrders.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-700">
                  {orders.length}
                </span>{" "}
                orders
              </p>

              <p className="text-xs text-slate-400">
                ShopSphere Admin
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
