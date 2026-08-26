import { Body, Controller, Delete, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { MessagingService } from './messaging.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

export class SendMessageDto {
  conversationId: string;
  senderId: string;
  senderRole: string;
  body: string;
}

export class CreateConversationDto {
  participantIds: string[];
  participantRoles: string[];
  studentId?: string | null;
  subject?: string;
}

@Controller('messaging')
@UseGuards(JwtAuthGuard)
export class MessagingController {
  constructor(private readonly svc: MessagingService) {}

  @Get('conversations/:userId')
  async conversations(@Param('userId') userId: string) {
    return this.svc.getConversationsForUser(userId);
  }

  @Get('conversations/:conversationId/messages')
  async messages(@Param('conversationId') conversationId: string) {
    return this.svc.getMessages(conversationId);
  }

  @Post('conversations')
  async getOrCreate(@Body() dto: CreateConversationDto) {
    return this.svc.getOrCreateConversation(dto);
  }

  @Post('messages')
  async sendMessage(@Body() dto: SendMessageDto) {
    return this.svc.sendMessage(dto);
  }

  @Delete('messages/:messageId')
  async deleteMessage(@Param('messageId') messageId: string, @Query('requesterId') requesterId: string) {
    return this.svc.deleteMessage(messageId, requesterId);
  }

  @Delete('conversations/:conversationId')
  async deleteConversation(@Param('conversationId') conversationId: string, @Query('requesterId') requesterId: string) {
    this.svc.deleteConversation(conversationId, requesterId);
    return { success: true };
  }

  @Get('teacher-contacts/parent/:userId')
  async teacherContactsForParent(@Param('userId') userId: string) {
    const user = this.svc.getUserById(userId);
    return this.svc.getTeacherContactsForParent(user?.studentIds || []);
  }

  @Get('teacher-contacts/student/:studentId')
  async teacherContactForStudent(@Param('studentId') studentId: string) {
    return this.svc.getTeacherContactForStudent(studentId);
  }

  @Get('parent-contacts/teacher/:teacherId')
  async parentContactsForTeacher(@Param('teacherId') teacherId: string) {
    return this.svc.getParentContactsForTeacher(teacherId);
  }
}