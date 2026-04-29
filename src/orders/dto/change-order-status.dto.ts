import { IsEnum, IsUUID } from 'class-validator';
import { OrderStatus } from 'generated/prisma/enums';
import { OrderStatusList } from '../enum/order.enum';

export class ChangeOrderStatusDto {
  @IsUUID()
  id: string;

  @IsEnum(OrderStatusList, {
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    message: `Valid status are ${OrderStatusList}`,
  })
  status: OrderStatus;
}
