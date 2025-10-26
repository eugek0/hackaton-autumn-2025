// src/components/Dashboard/Dashboard.tsx
import React from 'react';
import { Chart } from 'react-google-charts';
import { Typography, Card, Col, Row, Statistic, Badge, Spin } from 'antd';
import {
  LineChart, Line, PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';
import { useMediaQuery } from 'react-responsive';
import {
  useGetMetricsQuery,
  useGetStagesQuery,
  useGetRevenueByMonthQuery,
  useGetTopManagersQuery,
  useGetRecentChangesQuery,
  useGetGanttQuery,
  useGetAllProjectsQuery, // ← ДОБАВИЛ ЭТОТ ИМПОРТ
} from '@/api/dashboardApi';
import styles from './Dashboard.module.scss';
import logo from '/img/rostelecom-logo-rus.svg';

// Форматирование чисел
const formatNumber = (num: number) => {
  if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(1)} млрд`;
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)} млн`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)} тыс`;
  return num.toString();
};

export default function Dashboard() {
  const isMobile = useMediaQuery({ maxWidth: 576 });

  // RTK Query
  const { data: metrics = { totalProjects: 0, totalRevenue: 0, revenueWithProbability: 0, activeProjects: 0 }, isLoading: loadingMetrics } = useGetMetricsQuery();
  const { data: stages = [], isLoading: loadingStages } = useGetStagesQuery();
  const { data: revenue = [], isLoading: loadingRevenue } = useGetRevenueByMonthQuery();
  const { data: managers = [], isLoading: loadingManagers } = useGetTopManagersQuery();
  const { data: changes = [], isLoading: loadingChanges } = useGetRecentChangesQuery();
  const { data: ganttRaw = [], isLoading: loadingGantt } = useGetGanttQuery();
  const { data: allProjects = [], isLoading: loadingAllProjects } = useGetAllProjectsQuery(); // ← ДОБАВИЛ ЭТОТ ХУК

  // ДОБАВИЛ loadingAllProjects В ОБЩУЮ ЗАГРУЗКУ
  const loading = loadingMetrics || loadingStages || loadingRevenue || loadingManagers || loadingChanges || loadingGantt || loadingAllProjects;

  // ДОБАВИЛ console.log ДЛЯ ПРОВЕРКИ ДАННЫХ
  console.log('Все проекты с бэкенда:', allProjects);
  console.log('Метрики:', metrics);
  console.log('Этапы:', stages);

  if (loading) {
    return (
      <div className={styles.loading}>
        <Spin size="large" />
      </div>
    );
  }

  // Адаптация данных для PieChart
  const stageChartData = stages.map((s: any) => ({
    name: s.name,
    value: s.value,
    color: s.color || '#7700FF',
  }));

  // Форматирование Gantt
  const ganttData = [
    ['Task ID', 'Task Name', 'Start Date', 'End Date', 'Duration', 'Percent Complete', 'Dependencies'],
    ...ganttRaw.map((task: any) => [
      task.id,
      task.name,
      new Date(task.start),
      new Date(task.end),
      0,
      task.percent,
      task.dependencies || null,
    ]),
  ];

  return (
    <div className={styles.dashboardContent}>
      {/* МЕТРИКИ */}
      <Row gutter={[16, 16]} className={styles.metrics}>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.metricCard}>
            <Statistic 
              title="Всего проектов" 
              value={allProjects.length} // ← ИСПОЛЬЗУЕМ ДАННЫЕ ИЗ НОВОГО ЗАПРОСА
              valueStyle={{ color: '#7700FF' }} 
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.metricCard}>
            <Statistic title="Общая выручка" value={formatNumber(metrics.totalRevenue)} prefix="₽" valueStyle={{ color: '#10B981' }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.metricCard}>
            <Statistic title="Выручка с вероятностью" value={formatNumber(metrics.revenueWithProbability)} prefix="₽" valueStyle={{ color: '#F59E0B' }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.metricCard}>
            <Statistic title="Проектов в работе" value={metrics.activeProjects} valueStyle={{ color: '#3B82F6' }} />
          </Card>
        </Col>
      </Row>

      {/* ГРАФИКИ */}
      <Row gutter={[16, 16]} className={styles.charts}>

        {/* По этапам */}
        <Col xs={24} lg={8}>
          <Card title="По этапам" className={styles.chartCard}>
            <ResponsiveContainer width="100%" height={isMobile ? 280 : 240}>
              {isMobile ? (
                <BarChart data={stageChartData} margin={{ top: 10, right: 10, left: 10, bottom: 40 }}>
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={60} tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#7700FF" />
                </BarChart>
              ) : (
                <PieChart>
                  <Pie data={stageChartData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value">
                    {stageChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              )}
            </ResponsiveContainer>
          </Card>
        </Col>

        {/* Выручка по месяцам */}
        <Col xs={24} lg={8}>
          <Card title="Выручка по месяцам" className={styles.chartCard}>
            <ResponsiveContainer width="100%" height={isMobile ? 280 : 240}>
              <LineChart data={revenue} margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
                <XAxis dataKey="month" tick={{ fontSize: isMobile ? 10 : 12 }} />
                <YAxis tickFormatter={(v) => `${v / 1_000_000}M`} tick={{ fontSize: isMobile ? 10 : 12 }} />
                <Tooltip formatter={(v: number) => `${v.toLocaleString()} ₽`} />
                <Line type="monotone" dataKey="revenue" stroke="#7700FF" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        {/* Топ-менеджеры */}
        <Col xs={24} lg={8}>
          <Card title="Топ-менеджеры" className={styles.chartCard}>
            <ResponsiveContainer width="100%" height={isMobile ? 280 : 240}>
              <BarChart data={managers} margin={{ top: 10, right: 10, left: 10, bottom: 30 }}>
                <XAxis dataKey="name" angle={isMobile ? -45 : 0} textAnchor={isMobile ? "end" : "middle"} height={isMobile ? 60 : 40} tick={{ fontSize: isMobile ? 10 : 12 }} />
                <YAxis tick={{ fontSize: isMobile ? 10 : 12 }} />
                <Tooltip />
                <Bar dataKey="projects" fill="#7700FF" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* Последние изменения */}
      <Card title="Последние изменения" className={styles.changesCard}>
        <div className={styles.changesList}>
          {changes.map(change => (
            <div key={change.id} className={styles.changeItem}>
              <Badge
                status={
                  change.type === 'new' ? 'success' :
                  change.type === 'removed' ? 'error' :
                  change.type === 'stage' ? 'processing' : 'warning'
                }
                text={
                  change.type === 'new' ? `Новый: ${change.project}` :
                  change.type === 'removed' ? `Снят: ${change.project}` :
                  change.type === 'stage' ? `${change.project}: ${change.from} → ${change.to}` :
                  `${change.project}: ${change.change}`
                }
              />
            </div>
          ))}
        </div>
      </Card>

      {/* ГАНТА */}
      <Card title="Диаграмма Ганта проектов" className={styles.ganttCard}>
        <div className={styles.ganttWrapper}>
          {loadingGantt ? <Spin /> : (
            <Chart
              chartType="Gantt"
              width="100%"
              height={isMobile ? "220px" : "280px"}
              data={ganttData}
              options={{
                gantt: {
                  trackHeight: isMobile ? 32 : 42,
                  barHeight: isMobile ? 26 : 34,
                  barCornerRadius: 6,
                  criticalPathEnabled: true,
                  criticalPathStyle: { stroke: '#EF4444', strokeWidth: 3 },
                  arrow: { color: '#7700FF', width: 2 },
                  labelStyle: { fontSize: isMobile ? 9 : 11 },
                  innerGridTrack: { fill: '#f9f9fb' },
                  innerGridDarkTrack: { fill: '#f1f1f1' },
                },
              }}
            />
          )}
        </div>
      </Card>

    </div>
  );
}