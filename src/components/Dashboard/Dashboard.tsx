import { Card, Col, Row, Statistic, Spin, Flex } from "antd";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useMediaQuery } from "react-responsive";
import { useGetAllProjectsQuery } from "@/components/Dashboard/dashboardApi";
import styles from "./Dashboard.module.scss";

// Форматирование чисел
const formatNumber = (num: number) => {
  if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(1)} млрд`;
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)} млн`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)} тыс`;
  return num.toString();
};

// Функция для преобразования monthly_revenue в данные для LineChart
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const transformMonthlyRevenue = (monthlyRevenue: any) => {
  if (!monthlyRevenue) return [];

  return Object.entries(monthlyRevenue).map(([month, revenue]) => ({
    month: month.charAt(0).toUpperCase() + month.slice(1),
    revenue: revenue,
  }));
};

// Функция для преобразования yearly_revenue в данные для LineChart
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const transformYearlyRevenue = (yearlyRevenue: any) => {
  if (!yearlyRevenue) return [];

  return Object.entries(yearlyRevenue).map(([year, revenue]) => ({
    year: year,
    revenue: revenue,
  }));
};

export default function Dashboard() {
  const isMobile = useMediaQuery({ maxWidth: 576 });

  const { data: allProjects, isLoading: loadingAllProjects } = useGetAllProjectsQuery();

  if (loadingAllProjects) {
    return (
      <Flex align="center" justify="center" style={{ height: "70vh" }} className={styles.loading}>
        <Spin size="large" />
      </Flex>
    );
  }

  // Преобразуем данные для графиков
  const monthlyRevenueData = transformMonthlyRevenue(allProjects?.monthly_revenue);
  const yearlyRevenueData = transformYearlyRevenue(allProjects?.yearly_revenue);

  return (
    <div className={styles.dashboardContent}>
      {/* МЕТРИКИ */}
      <Row gutter={[16, 16]} className={styles.metrics}>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.metricCard}>
            <Statistic
              title="Всего проектов"
              value={allProjects?.count_projects}
              valueStyle={{ color: "#7700FF" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.metricCard}>
            <Statistic
              title="Общая выручка"
              value={formatNumber(allProjects?.total_revenue ?? 0)}
              prefix="₽"
              valueStyle={{ color: "#10B981" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.metricCard}>
            <Statistic
              title="Проектов в работе"
              value={allProjects?.count_in_job}
              valueStyle={{ color: "#3B82F6" }}
            />
          </Card>
        </Col>
      </Row>

      {/* ГРАФИКИ */}
      <Row gutter={[16, 16]} className={styles.charts}>
        {/* Выручка по месяцам */}
        {monthlyRevenueData.length > 0 && (
          <Col xs={24} lg={8}>
            <Card title="Выручка по месяцам" className={styles.chartCard}>
              <ResponsiveContainer width="100%" height={isMobile ? 280 : 240}>
                <LineChart
                  data={monthlyRevenueData}
                  margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
                >
                  <XAxis dataKey="month" tick={{ fontSize: isMobile ? 10 : 12 }} />
                  <YAxis
                    tickFormatter={(v) => `${formatNumber(v)}`}
                    tick={{ fontSize: isMobile ? 10 : 12 }}
                  />
                  <Tooltip formatter={(v: number) => `${v.toLocaleString()} ₽`} />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#7700FF"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        )}

        {/* Выручка по годам */}
        {yearlyRevenueData.length > 0 && (
          <Col xs={24} lg={8}>
            <Card title="Выручка по годам" className={styles.chartCard}>
              <ResponsiveContainer width="100%" height={isMobile ? 280 : 240}>
                <BarChart
                  data={yearlyRevenueData}
                  margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
                >
                  <XAxis dataKey="year" tick={{ fontSize: isMobile ? 10 : 12 }} />
                  <YAxis
                    tickFormatter={(v) => `${formatNumber(v)}`}
                    tick={{ fontSize: isMobile ? 10 : 12 }}
                  />
                  <Tooltip formatter={(v: number) => `${v.toLocaleString()} ₽`} />
                  <Bar dataKey="revenue" fill="#10B981" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        )}
      </Row>
    </div>
  );
}

