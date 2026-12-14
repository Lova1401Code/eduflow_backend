import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenAI } from '@google/genai';
import { buildSystemPrompt, EduFlowRole } from './eduflow.prompts';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly genAI: GoogleGenAI;

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is missing');
    }

    this.genAI = new GoogleGenAI({ apiKey });
  }

  async generate(message: string, role: EduFlowRole | null = null): Promise<string> {
    try {
      const systemPrompt = buildSystemPrompt(role);

      const response = await this.genAI.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: message,
        config: {
          systemInstruction: systemPrompt,
        },
      });

      return response.text || "Aucune réponse générée.";
    } catch (error) {
      this.logger.error(`Erreur Gemini: ${error?.message ?? error}`);
      throw new InternalServerErrorException(
        'Le service IA est temporairement indisponible. Veuillez réessayer plus tard.',
      );
    }
  }
}