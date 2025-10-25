import type { Project } from "@/containers/Projects/types";

export const MOCK_PROJECTS: Project[] = [
  {
    idp: "P001",
    name: "CRM для медицинского центра",
    inn: "7723456789",
    segment_id: "S001",
    description: "Система управления пациентами и расписанием врачей.",
    project_finances: {
      "2024": {
        january: { sum: 120000, status: "paid" },
        february: { sum: 95000, status: "pending" },
        march: { sum: 110000, status: "paid" },
      },
      "2025": {
        january: { sum: 130000, status: "paid" },
        february: { sum: 105000, status: "planned" },
      },
    },
    stage_id: "STG001",
    manager_id: "MNG001",
    service_id: "SRV001",
    payment_type_id: "PAY001",
    created_at: "2024-11-15T10:30:00Z",
    updated_at: "2025-02-12T09:15:00Z",
    user_create: "admin",
    user_update: "manager1",
  },
  {
    idp: "P002",
    name: "Сервис бронирования залов",
    inn: "7812345670",
    segment_id: "S002",
    description: "Веб-приложение для внутренних бронирований помещений компании.",
    project_finances: {
      "2024": {
        january: { sum: 80000, status: "paid" },
        march: { sum: 95000, status: "paid" },
      },
      "2025": {
        february: { sum: 102000, status: "planned" },
        april: { sum: 108000, status: "pending" },
      },
    },
    stage_id: "STG002",
    manager_id: "MNG002",
    service_id: "SRV002",
    payment_type_id: "PAY002",
    created_at: "2024-09-20T14:45:00Z",
    updated_at: "2025-01-10T16:00:00Z",
    user_create: "admin",
    user_update: "manager2",
  },
  {
    idp: "P003",
    name: "Портал аналитики продаж",
    inn: "7705123456",
    segment_id: "S003",
    description: "Интерактивная платформа анализа продаж и KPI.",
    project_finances: {
      "2023": {
        december: { sum: 125000, status: "paid" },
      },
      "2024": {
        january: { sum: 140000, status: "paid" },
        february: { sum: 135000, status: "paid" },
        march: { sum: 100000, status: "pending" },
      },
      "2025": {
        january: { sum: 160000, status: "planned" },
      },
    },
    stage_id: "STG003",
    manager_id: "MNG003",
    service_id: "SRV003",
    payment_type_id: "PAY001",
    created_at: "2023-12-28T09:00:00Z",
    updated_at: "2025-02-01T18:45:00Z",
    user_create: "system",
    user_update: "manager3",
  },
];
