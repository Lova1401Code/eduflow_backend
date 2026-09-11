import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenAI } from '@google/genai';

@Injectable()
export class AiService {
  private readonly genAI: GoogleGenAI;

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is missing');
    }

    this.genAI = new GoogleGenAI({ apiKey });
  }

  async generate(message: string): Promise<string> {
    try {
      const response = await this.genAI.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: message,
      });

      return response.text || "Aucune réponse générée.";
    } catch (error) {
      throw new InternalServerErrorException(
        `Erreur avec le service Gemini IA : ${error.message}`,
      );
    }
  }
}