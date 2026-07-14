import { IsNumber, IsNotEmpty } from 'class-validator';

export class AssignRoleDto {
  @IsNumber()
  @IsNotEmpty()
  roleId: number;
}
