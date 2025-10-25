import type { FC } from "react";
import { DatePicker, Flex, Typography } from "antd";

const { Text } = Typography;

export const FinancialData: FC = () => {
  return (
    <Flex>
      <div>
        <DatePicker picker="year" />
      </div>
      <div>
        <Flex>
          <Text>Месяц</Text>
          <Text>Сумма</Text>
          <Text>Статус</Text>
        </Flex>
      </div>
    </Flex>
  );
};
