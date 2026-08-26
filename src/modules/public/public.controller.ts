import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { PublicService } from './public.service';
import { NewsService } from '../news/news.service';
import { AdmissionsService } from '../admissions/admissions.service';

@Controller('public')
export class PublicController {
  constructor(
    private readonly svc: PublicService,
    private readonly newsSvc: NewsService,
    private readonly admissionsSvc: AdmissionsService,
  ) {}

  @Get('school')
  school() { return this.svc.getSchool(); }

  @Get('director')
  director() { return this.svc.getDirector(); }

  @Get('why-choose')
  whyChoose() { return this.svc.getWhyChoose(); }

  @Get('levels')
  levels() { return this.svc.getLevels(); }

  @Get('levels/:slug')
  levelBySlug(@Param('slug') slug: string) { return this.svc.getLevelBySlug(slug); }

  @Get('series')
  series() { return this.svc.getSeries(); }

  @Get('series/:slug')
  serieBySlug(@Param('slug') slug: string) { return this.svc.getSerieBySlug(slug); }

  @Get('events')
  events() { return this.svc.getEvents(); }

  @Get('infrastructures')
  infrastructures() { return this.svc.getInfrastructures(); }

  @Get('administration')
  administration() { return this.svc.getAdministration(); }

  @Get('partners')
  partners() { return this.svc.getPartners(); }

  @Get('org-chart')
  orgChart() { return this.svc.getOrgChart(); }

  @Get('about')
  about() { return this.svc.getAbout(); }

  @Get('admissions')
  admissions() { return this.svc.getAdmissions(); }

  @Get('school-life')
  schoolLife() { return this.svc.getSchoolLife(); }

  @Get('results')
  results() { return this.svc.getResults(); }

  @Get('calendar')
  calendar() { return this.svc.getCalendar(); }

  @Get('faq')
  faq() { return this.svc.getFaq(); }

  @Get('downloads')
  downloads() { return this.svc.getDownloads(); }

  @Get('news')
  async news(@Query('category') category?: string) {
    const result = await this.newsSvc.findMany({ category });
    return result.items;
  }

  @Get('news/category/:category')
  async newsByCategory(@Param('category') category: string) {
    const result = await this.newsSvc.findMany({ category });
    return result.items;
  }

  @Get('news/slug/:slug')
  async newsBySlug(@Param('slug') slug: string) {
    return this.newsSvc.findBySlug(slug);
  }

  @Get('news/recent')
  async recentNews(@Query('limit') limit?: string) {
    return this.newsSvc.getRecent(limit ? Number(limit) : 4);
  }

  @Get('testimonials')
  testimonials() { return this.svc.getTestimonials(); }

  @Get('gallery')
  gallery() { return this.svc.getGallery(); }

  @Get('team')
  team() { return this.svc.getTeam(); }

  @Get('stats')
  stats() { return this.svc.getPublicStats(); }

  @Get('dashboard-stats')
  dashboardStats() { return this.svc.getDashboardStats(); }

  @Get('notifications')
  notifications() { return this.svc.getNotifications(); }

  @Post('contact')
  contact(@Body() payload: any) { return this.svc.submitContact(payload); }

  @Post('admission-apply')
  admissionApply(@Body() payload: any) {
    return this.admissionsSvc.apply(payload);
  }
}