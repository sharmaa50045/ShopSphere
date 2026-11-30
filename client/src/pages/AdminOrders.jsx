import React, { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  ChartNoAxesCombined,
  Settings,
  Search,
  Bell,
  ChevronDown,
  CalendarDays,
  Download,
  RefreshCw,
  Eye,
  Clock3,
  Box,
  CheckCircle2,
  Wallet,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

const initialOrders = [
  { id: "#SS76098586", date: "28 Nov 2026", customer: "Alok", phone: "8287417065", total: 59999, items: 1, payment: "COD", status: "Pending" },
  { id: "#SS75063451", date: "28 Nov 2026", customer: "Aaditya Sharma", phone: "8287417065", total: 119998, items: 2, payment: "COD", status: "Pending" },
  { id: "#SS74176147", date: "28 Nov 2026", customer: "Aaditya Sharma", phone: "8287417065", total: 119998, items: 2, payment: "COD", status: "Pending" },
  { id: "#SS72964000", date: "28 Nov 2026", customer: "Aaditya Sharma", phone: "8287417065", total: 119998, items: 2, payment: "COD", status: "Pending" },
  { id: "#SS72940374", date: "28 Nov 2026", customer: "Aaditya Sharma", phone: "8287417065", total: 119998, items: 2, payment: "COD", status: "Pending" },
  { id: "#SS72452507", date: "28 Nov 2026", customer: "Aaditya Sharma", phone: "8287417065", total: 123497, items: 3, payment: "Paid", status: "Delivered" },
  { id: "#SS71573553", date: "27 Nov 2026", customer: "Aaditya Sharma", phone: "8287417065", total: 127495, items: 5, payment: "COD", status: "Pending" },
  { id: "#SS16637735", date: "26 Nov 2026", customer: "Aaditya Sharma", phone: "8287417065", total: 2499, items: 1, payment: "Paid", status: "Delivered" },
  { id: "#SS16544279", date: "26 Nov 2026", customer: "Aaditya Sharma", phone: "8287417065", total: 119998, items: 2, payment: "Paid", status: "Processing" },
  { id: "#SS16259696", date: "26 Nov 2026", customer: "Aaditya Sharma", phone: "8287417065", total: 119998, items: 2, payment: "Unpaid", status: "Cancelled" },
];

const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const statusClasses = {
  Pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Processing: "bg-sky-500/10 text-sky-400 border-sky-500/20",
  Delivered: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Cancelled: "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/admin/dashboard" },
  { label: "Products", icon: Package, to: "/admin/products" },
  { label: "Orders", icon: ShoppingCart, to: "/admin/orders", active: true },
  { label: "Customers", icon: Users, to: "/admin/customers" },
  { label: "Analytics", icon: ChartNoAxesCombined, to: "/admin/analytics" },
  { label: "Settings", icon: Settings, to: "/admin/settings" },
];

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>
          <p className="mt-2 text-xs text-slate-400">{subtitle}</p>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

export default function AdminOrders() {
  const [orders, setOrders] = useState(initialOrders);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const totalRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.total, 0);

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      subtitle: "All orders received",
      icon: ShoppingCart,
      color: "bg-violet-50 text-violet-600",
    },
    {
      title: "Pending Orders",
      value: orders.filter((o) => o.status === "Pending").length,
      subtitle: "Awaiting confirmation",
      icon: Clock3,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Processing",
      value: orders.filter((o) => o.status === "Processing").length,
      subtitle: "Currently being prepared",
      icon: Box,
      color: "bg-sky-50 text-sky-600",
    },
    {
      title: "Delivered",
      value: orders.filter((o) => o.status === "Delivered").length,
      subtitle: "Successfully completed",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  const filters = ["All", "Pending", "Processing", "Delivered", "Cancelled"];

  const filteredOrders = useMemo(() => {
    const term = search.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesFilter =
        activeFilter === "All" || order.status === activeFilter;

      const matchesSearch =
        !term ||
        order.id.toLowerCase().includes(term) ||
        order.customer.toLowerCase().includes(term) ||
        order.phone.includes(term) ||
        order.payment.toLowerCase().includes(term);

      return matchesFilter && matchesSearch;
    });
  }, [orders, activeFilter, search]);

  const updateStatus = (orderId, newStatus) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );

    if (selectedOrder?.id === orderId) {
      setSelectedOrder((previous) => ({
        ...previous,
        status: newStatus,
      }));
    }
  };

  const exportOrders = () => {
    const rows = [
      ["Order ID", "Date", "Customer", "Phone", "Total", "Items", "Payment", "Status"],
      ...filteredOrders.map((order) => [
        order.id,
        order.date,
        order.customer,
        order.phone,
        order.total,
        order.items,
        order.payment,
        order.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "shopsphere-orders.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearch("");
    setActiveFilter("All");
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    localStorage.removeItem("adminAuth");
    window.location.href = "/admin";
  };

  return (
    <div className="admin-orders-page min-h-screen w-full bg-slate-50 text-slate-800">

      {/* MOBILE SIDEBAR BACKDROP */}
      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-slate-200 bg-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* BRAND */}
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-slate-100 px-6">
          <Link to="/admin/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-lg font-bold text-white shadow-lg shadow-violet-200">
              S
            </div>

            <span className="text-lg font-bold text-slate-900">
              Shop<span className="text-violet-600">Sphere</span>
            </span>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* NAVIGATION */}
        <div className="px-4 pt-6">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-400">
            Main menu
          </p>

          <nav className="space-y-1">
            {navItems.map(({ label, icon: Icon, to, active }) => (
              <Link
                key={label}
                to={to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-violet-50 text-violet-700"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon size={18} />

                <span>{label}</span>

                {active && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-violet-500" />
                )}
              </Link>
            ))}
          </nav>
        </div>

        {/* ADMIN PROFILE */}
        <div className="mt-auto p-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-700">
                A
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-800">
                  Administrator
                </p>
                <p className="text-xs text-slate-500">ShopSphere Admin</p>
              </div>
            </div>

            <button
              onClick={logout}
              className="mt-4 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
            >
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="min-h-screen w-full lg:ml-[260px] lg:w-[calc(100%-260px)]">

        {/* TOPBAR */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
            >
              <Menu size={19} />
            </button>

            <div className="relative hidden w-full max-w-[420px] sm:block">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={17}
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search orders, customers, phone..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-50"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800">
              <Bell size={19} />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
            </button>

            <div className="hidden h-8 w-px bg-slate-200 sm:block" />

            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold text-white">
                A
              </div>

              <span className="hidden text-sm font-medium text-slate-700 sm:block">
                Admin
              </span>

              <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="w-full p-4 sm:p-6 lg:p-8 xl:p-10">

          {/* PAGE TITLE */}
          <div className="mb-8 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
                <span>Admin</span>
                <span>/</span>
                <span className="font-medium text-violet-600">Orders</span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Order Management
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Monitor, manage and fulfil your customer orders.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-slate-50"
              >
                <RefreshCw size={15} />
                Reset filters
              </button>

              <button
                onClick={exportOrders}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
              >
                <Download size={15} />
                Export orders
              </button>
            </div>
          </div>

          {/* STATS */}
          <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.title} {...stat} />
            ))}
          </div>

          {/* REVENUE CARD */}
          <div className="mb-7 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Revenue from non-cancelled orders
              </p>

              <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {formatPrice(totalRevenue)}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-700 sm:self-auto">
              <Wallet size={17} />
              Order overview
            </div>
          </div>

          {/* ORDERS TABLE CARD */}
          <section className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* TABLE HEADER */}
            <div className="border-b border-slate-200 p-4 sm:p-6">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    All orders
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Review order details and update fulfilment status.
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500">
                  <CalendarDays size={16} />
                  <span>All time</span>
                  <ChevronDown size={15} />
                </div>
              </div>

              {/* MOBILE SEARCH */}
              <div className="relative mt-4 sm:hidden">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search orders or customers..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-violet-300 focus:bg-white"
                />
              </div>

              {/* FILTER BUTTONS */}
              <div className="mt-5 flex flex-wrap gap-2">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                      activeFilter === filter
                        ? "bg-violet-600 text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                    }`}
                  >
                    {filter}

                    {filter === "All" && (
                      <span
                        className={`ml-2 ${
                          activeFilter === filter
                            ? "text-violet-100"
                            : "text-slate-400"
                        }`}
                      >
                        {orders.length}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* TABLE */}
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[1050px] border-collapse text-left">
                <thead>
                  <tr className="bg-slate-50">
                    {[
                      "Order ID",
                      "Customer",
                      "Date",
                      "Items",
                      "Payment",
                      "Amount",
                      "Status",
                      "Actions",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="border-b border-slate-200 px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500"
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
                      {/* ORDER ID */}
                      <td className="whitespace-nowrap px-5 py-4">
                        <span className="text-sm font-semibold text-violet-600">
                          {order.id}
                        </span>
                      </td>

                      {/* CUSTOMER */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-50 text-xs font-bold text-violet-700">
                            {order.customer.charAt(0).toUpperCase()}
                          </div>

                          <div>
                            <p className="whitespace-nowrap text-sm font-medium text-slate-800">
                              {order.customer}
                            </p>

                            <p className="mt-0.5 text-xs text-slate-400">
                              {order.phone}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* DATE */}
                      <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-500">
                        {order.date}
                      </td>

                      {/* ITEMS */}
                      <td className="px-5 py-4 text-sm text-slate-500">
                        {order.items} {order.items === 1 ? "item" : "items"}
                      </td>

                      {/* PAYMENT */}
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-semibold ${
                            order.payment === "Paid"
                              ? "bg-emerald-50 text-emerald-700"
                              : order.payment === "COD"
                              ? "bg-slate-100 text-slate-600"
                              : "bg-rose-50 text-rose-600"
                          }`}
                        >
                          {order.payment}
                        </span>
                      </td>

                      {/* AMOUNT */}
                      <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-slate-900">
                        {formatPrice(order.total)}
                      </td>

                      {/* STATUS */}
                      <td className="px-5 py-4">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateStatus(order.id, e.target.value)
                          }
                          className={`rounded-full border px-3 py-2 text-xs font-semibold outline-none ${statusClasses[order.status]}`}
                        >
                          {filters.slice(1).map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* ACTIONS */}
                      <td className="px-5 py-4">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          title="View order"
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-violet-50 hover:text-violet-600"
                        >
                          <Eye size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}

                  {/* EMPTY STATE */}
                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan={8} className="px-5 py-16 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                          <Search size={20} />
                        </div>

                        <p className="mt-3 font-medium text-slate-700">
                          No orders found
                        </p>

                        <p className="mt-1 text-sm text-slate-400">
                          Try another search or status filter.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* TABLE FOOTER */}
            <div className="flex flex-col gap-2 border-t border-slate-200 bg-slate-50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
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
                ShopSphere Admin Panel
              </p>
            </div>
          </section>
        </main>
      </div>

      {/* ORDER DETAILS MODAL */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Order details
                </p>

                <h3 className="mt-1 text-xl font-bold text-slate-900">
                  {selectedOrder.id}
                </h3>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6 space-y-3">
              {[
                ["Customer", selectedOrder.customer],
                ["Phone", selectedOrder.phone],
                ["Order date", selectedOrder.date],
                ["Items", selectedOrder.items],
                ["Payment", selectedOrder.payment],
                ["Total amount", formatPrice(selectedOrder.total)],
                ["Status", selectedOrder.status],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3 text-sm"
                >
                  <span className="text-slate-500">{label}</span>

                  <span className="text-right font-medium text-slate-800">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="mt-6 w-full rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}