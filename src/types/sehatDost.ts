export type SehatDostResponseData = {
  title: string;
  severity: string;
  possible_conditions: string[];
  prevention: string[];
  home_care: string[];
  doctor_visit: boolean;
  emergency: boolean;
  summary: string;
};

export type SehatDostApiResponse = {
  assistant: string;
  response: SehatDostResponseData;
};

export type ChatMessage =
  | {
      id: number;
      role: 'user';
      content: string;
    }
  | {
      id: number;
      role: 'assistant';
      content: string;
    }
  | {
      id: number;
      role: 'assistant';
      response: SehatDostResponseData;
    };

export function isStructuredAssistantMessage(
  message: ChatMessage
): message is Extract<ChatMessage, { role: 'assistant'; response: SehatDostResponseData }> {
  return message.role === 'assistant' && 'response' in message;
}
