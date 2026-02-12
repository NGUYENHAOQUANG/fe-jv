import React, { useEffect, useState } from "react";
import axiosClient from "@/apis/axiosClient";
import { useNavigate } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  ComposedChart,
  Bar,
  Line,
} from "recharts";
import styles from "./styles.module.scss";
import Loading from "@/components/Loading/Loading";
import { formatCurrency } from "@/utils/helper"; // Import format tiền
import {
  FaDollarSign,
  FaShoppingCart,
  FaBoxOpen,
  FaUserFriends,
} from "react-icons/fa";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeFilter, setTimeFilter] = useState("week"); // 'week', 'month', 'year'
  const [chartData, setChartData] = useState([]);

  const navigate = useNavigate();

  // 1. Fetch Data từ API
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axiosClient.get("/admin/stats");
        setStats(res.data);
      } catch (error) {
        console.error("Lỗi loading stats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // 2. Xử lý dữ liệu biểu đồ khi Filter thay đổi
  useEffect(() => {
    if (!stats) return;

    let data = [];
    const daily = stats.dailyRevenue || [];
    const monthly = stats.monthlyRevenue || [];

    if (timeFilter === "week") {
      // Lấy 7 ngày gần nhất
      const today = new Date();
      for (let i = 6; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        // Chú ý: Backend đang trả về YYYY-MM-DD theo giờ VN (+7)
        // Cần đảm bảo string so sánh khớp nhau
        const dateString = d.toLocaleDateString("en-CA"); // YYYY-MM-DD (Local time)

        const found = daily.find((item) => item._id === dateString);
        data.push({
          name: d.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "2-digit",
          }),
          revenue: found ? found.total : 0,
          orders: found ? found.orders : 0,
        });
      }
    } else if (timeFilter === "month") {
      // Lấy 30 ngày gần nhất
      const today = new Date();
      for (let i = 29; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const dateString = d.toLocaleDateString("en-CA");

        const found = daily.find((item) => item._id === dateString);
        data.push({
          name: d.getDate(),
          revenue: found ? found.total : 0,
          orders: found ? found.orders : 0,
        });
      }
    } else if (timeFilter === "year") {
      // Dữ liệu theo 12 tháng
      for (let i = 1; i <= 12; i++) {
        const found = monthly.find((item) => item._id === i);
        data.push({
          name: `T${i}`,
          revenue: found ? found.total : 0,
          orders: found ? found.orders : 0,
        });
      }
    }
    setChartData(data);
  }, [stats, timeFilter]);

  if (loading)
    return (
      <div className={styles.loadingCenter}>
        <Loading />
      </div>
    );
  if (!stats)
    return <div className={styles.loadingCenter}>Chưa có dữ liệu thống kê</div>;

  // Pie Chart Data
  let pieData = stats.orderStatusStats.map((item) => ({
    name: item._id || "Unknown",
    value: item.count,
  }));
  if (pieData.length === 0) pieData = [{ name: "Trống", value: 1 }];

  const COLORS = ["#4318FF", "#6AD2FF", "#EFF4FB", "#F4F7FE", "#E0E5F2"];
  const STATUS_COLORS = {
    pending: "#F59E0B",
    processing: "#3B82F6",
    shipped: "#8B5CF6",
    delivered: "#10B981",
    cancelled: "#EF4444",
  };

  return (
    <div className={styles.dashboard}>
      {/* --- SECTION 1: CARDS OVERVIEW --- */}
      <div className={styles.cards}>
        {/* Doanh thu */}
        <div className={styles.card}>
          <div
            className={styles.cardIcon}
            style={{ background: "#F4F7FE", color: "#4318FF" }}
          >
            <FaDollarSign />
          </div>
          <div className={styles.cardInfo}>
            <span className={styles.cardTitle}>Tổng Doanh Thu</span>
            <span className={styles.cardValue}>
              {formatCurrency(stats.totalRevenue)}
            </span>
          </div>
        </div>

        {/* Đơn hàng */}
        <div
          className={`${styles.card} ${styles.clickable}`}
          onClick={() => navigate("/admin/orders")}
          style={{ cursor: "pointer" }}
          title="Quản lý đơn hàng"
        >
          <div
            className={styles.cardIcon}
            style={{ background: "#FFF8E1", color: "#FFB547" }}
          >
            <FaShoppingCart />
          </div>
          <div className={styles.cardInfo}>
            <span className={styles.cardTitle}>Tổng Đơn Hàng</span>
            <span className={styles.cardValue}>{stats.counts?.orders}</span>
          </div>
        </div>

        {/* Sản phẩm */}
        <div
          className={`${styles.card} ${styles.clickable}`}
          onClick={() => navigate("/admin/products")}
          style={{ cursor: "pointer" }}
          title="Quản lý sản phẩm"
        >
          <div
            className={styles.cardIcon}
            style={{ background: "#E9FBF3", color: "#01B574" }}
          >
            <FaBoxOpen />
          </div>
          <div className={styles.cardInfo}>
            <span className={styles.cardTitle}>Sản Phẩm</span>
            <span className={styles.cardValue}>{stats.counts?.products}</span>
          </div>
        </div>

        {/* Khách hàng */}
        <div
          className={`${styles.card} ${styles.clickable}`}
          onClick={() => navigate("/admin/users")}
          style={{ cursor: "pointer" }}
          title="Quản lý khách hàng"
        >
          <div
            className={styles.cardIcon}
            style={{ background: "#FEEFEE", color: "#EE5D50" }}
          >
            <FaUserFriends />
          </div>
          <div className={styles.cardInfo}>
            <span className={styles.cardTitle}>Khách Hàng</span>
            <span className={styles.cardValue}>{stats.counts?.users}</span>
          </div>
        </div>
      </div>

      {/* --- SECTION 2: MAIN CHART --- */}
      <div className={styles.mainChartSection}>
        <div className={styles.chartHeader}>
          <div className={styles.chartTitle}>
            <h3>Hiệu quả kinh doanh</h3>
            <p>
              So sánh{" "}
              <span style={{ color: "#4318FF", fontWeight: 600 }}>
                Doanh thu
              </span>{" "}
              và{" "}
              <span style={{ color: "#FFB547", fontWeight: 600 }}>
                Số đơn hàng
              </span>
            </p>
          </div>
          <div className={styles.filterTabs}>
            <button
              className={timeFilter === "week" ? styles.active : ""}
              onClick={() => setTimeFilter("week")}
            >
              Tuần
            </button>
            <button
              className={timeFilter === "month" ? styles.active : ""}
              onClick={() => setTimeFilter("month")}
            >
              Tháng
            </button>
            <button
              className={timeFilter === "year" ? styles.active : ""}
              onClick={() => setTimeFilter("year")}
            >
              Năm
            </button>
          </div>
        </div>

        <div className={styles.chartContainer}>
          <ResponsiveContainer width="100%" height={380}>
            <ComposedChart
              data={chartData}
              margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
            >
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4318FF" stopOpacity={1} />
                  <stop offset="100%" stopColor="#4318FF" stopOpacity={0.6} />
                </linearGradient>
              </defs>

              <CartesianGrid
                vertical={false}
                stroke="#E0E5F2"
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#A3AED0", fontSize: 12 }}
                dy={10}
                scale="point"
                padding={{ left: 30, right: 30 }}
              />

              <YAxis
                yAxisId="left"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#4318FF", fontSize: 12, fontWeight: 500 }}
                // Format số tiền trên trục Y cho gọn (ví dụ 100k, 1M)
                tickFormatter={(value) => {
                  if (value >= 1000000)
                    return `${(value / 1000000).toFixed(1)}M`;
                  if (value >= 1000) return `${(value / 1000).toFixed(0)}k`;
                  return value;
                }}
              />

              <YAxis
                yAxisId="right"
                orientation="right"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#FFB547", fontSize: 12, fontWeight: 500 }}
                tickFormatter={(value) => `${value}`}
              />

              <Tooltip
                contentStyle={{
                  background: "#fff",
                  borderRadius: "12px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  border: "none",
                  padding: "12px 16px",
                }}
                formatter={(value, name) => {
                  if (name === "Doanh thu") return formatCurrency(value);
                  return value;
                }}
                cursor={{ fill: "transparent" }}
              />

              <Legend iconType="circle" wrapperStyle={{ paddingTop: "10px" }} />

              <Bar
                yAxisId="left"
                dataKey="revenue"
                name="Doanh thu"
                fill="url(#barGradient)"
                barSize={30}
                radius={[6, 6, 0, 0]}
                animationDuration={1500}
              />

              <Line
                yAxisId="right"
                type="monotone"
                dataKey="orders"
                name="Số đơn hàng"
                stroke="#FFB547"
                strokeWidth={3}
                dot={{
                  r: 4,
                  fill: "#FFB547",
                  strokeWidth: 2,
                  stroke: "#fff",
                }}
                activeDot={{ r: 6, strokeWidth: 0 }}
                animationDuration={1500}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* --- SECTION 3: PIE CHART & TOP PRODUCTS --- */}
      <div className={styles.bottomSection}>
        <div className={styles.pieBox}>
          <h3>Tỷ lệ trạng thái đơn hàng</h3>
          <div className={styles.pieContainer}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => {
                    const statusKey = entry.name.toLowerCase();
                    const color =
                      STATUS_COLORS[statusKey] || COLORS[index % COLORS.length];
                    return <Cell key={`cell-${index}`} fill={color} />;
                  })}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
            <div className={styles.pieCenterText}>
              <span>Tổng</span>
              <h4>{stats.counts?.orders}</h4>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className={styles.tableBox}>
          <h3>Top sản phẩm bán chạy</h3>
          <table className={styles.miniTable}>
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>Giá</th>
                <th>Đã bán</th>
                <th>Doanh thu</th>
              </tr>
            </thead>
            <tbody>
              {stats.topProducts && stats.topProducts.length > 0 ? (
                stats.topProducts.map((p, i) => (
                  <tr key={i}>
                    <td>
                      <div className={styles.productCell}>
                        <img src={p.image} alt="" />
                        <span>{p.name}</span>
                      </div>
                    </td>
                    {/* Format tiền */}
                    <td>{formatCurrency(p.price)}</td>
                    <td style={{ textAlign: "center" }}>{p.totalSold}</td>
                    <td style={{ fontWeight: "bold" }}>
                      {formatCurrency(p.revenue)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className={styles.empty}>
                    Chưa có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- SECTION 4: RECENT ORDERS --- */}
      <div className={styles.recentOrdersBox}>
        <div className={styles.boxHeader}>
          <h3>Giao dịch gần đây</h3>
          <button onClick={() => navigate("/admin/orders")}>Xem tất cả</button>
        </div>
        <table className={styles.fullTable}>
          <thead>
            <tr>
              <th>Khách hàng</th>
              <th>Ngày đặt</th>
              <th>Trạng thái</th>
              <th>Tổng tiền</th>
            </tr>
          </thead>
          <tbody>
            {stats.recentOrders &&
              stats.recentOrders.map((order, i) => (
                <tr key={i}>
                  <td>
                    {order.firstName} {order.lastName}
                  </td>
                  <td>
                    {new Date(order.createdAt).toLocaleDateString("vi-VN")}
                  </td>
                  <td>
                    <span
                      className={styles.statusDot}
                      style={{
                        background:
                          STATUS_COLORS[order.deliveryStatus] || "#ccc",
                      }}
                    ></span>
                    <span style={{ textTransform: "capitalize" }}>
                      {order.deliveryStatus}
                    </span>
                  </td>
                  <td style={{ fontWeight: "bold" }}>
                    {formatCurrency(order.totalAmount)}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
