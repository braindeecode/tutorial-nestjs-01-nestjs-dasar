import { Controller, Get, UseGuards } from '@nestjs/common';
import { Roles } from 'src/roles/roles.decorator';
import { RolesGuard } from 'src/roles/roles.guard';

@UseGuards(RolesGuard)
@Roles('super-admin', 'admin')
@Controller('admin')
export class AdminController {
  @Get()
  getAdmins(): string {
    return 'This method return admins';
  }
}
