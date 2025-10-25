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
    title: "Этапов и вероятностей",
    value: 'stages',
  },
  {
    title: "Справочник затрат",
    value: "expenses"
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
