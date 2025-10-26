interface DirectoryCardI {
    title: string
    value: string
}

export const directories: DirectoryCardI[] = [
  {
    title: "Справочник услуг",
    value: "services",
  },
  {
    title: "Справочник услуг крупно",
    value: "servicesCategory",
  },
  {
    title: "Справочник типов платежей",
    value: "payment",
  },
  {
    title: "Справочник сегметов",
    value: "segment",
  },
  {
    title: "Справочник оценок",
    value: "mark",
  },
  {
    title: "Индиктор",
    value: "indicators",
  },
  {
    title: "Справочник этапов",
    value: 'stages',
  },
  {
    title: "Справочник вероятностей",
    value: 'probability',
  },
  {
    title: "Справочник видов затрат",
    value: "expensesTypes"
  },
  {
    title: "Справочник статей затрат",
    value: "expensesCategories"
  },
  {
    title: "Справочник статуса исчисления выручки",
    value: "revenue-status",
  },
  {
    title: "Справочник статуса отражения затрат",
    value: "expenses-status",
  },
];
