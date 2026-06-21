import { describe, it, expect } from "vitest";
import { buildGeminiRequest, parseGeminiResponse } from "../worker/src/gemini.js";

describe("buildGeminiRequest", () => {
  it("pune imaginea base64 și promptul în structura Gemini", () => {
    const req = buildGeminiRequest("BASE64DATA", "image/jpeg");
    const parts = req.contents[0].parts;
    expect(parts.some(p => p.inline_data?.data === "BASE64DATA")).toBe(true);
    expect(parts.some(p => typeof p.text === "string" && p.text.length > 0)).toBe(true);
    expect(req.generationConfig.responseMimeType).toBe("application/json");
  });

  it("promptul universal acoperă toate categoriile + prudența la ciuperci", () => {
    const prompt = buildGeminiRequest("X", "image/jpeg").contents[0].parts.find(p => p.text).text.toLowerCase();
    for (const cat of ["insect", "plant", "ciuperc", "piatr", "animal"]) {
      expect(prompt).toContain(cat);
    }
    expect(prompt).toContain("niciodată"); // regula ciuperci
  });
});

describe("parseGeminiResponse", () => {
  it("extrage JSON-ul cu schema unificată", () => {
    const apiResp = {
      candidates: [{ content: { parts: [{ text: '{"is_subject":true,"category":"piatra","common_name_ro":"Cuarț","sections":[{"title":"Descriere","text":"x"}]}' }] } }],
    };
    const out = parseGeminiResponse(apiResp);
    expect(out.is_subject).toBe(true);
    expect(out.category).toBe("piatra");
    expect(out.sections[0].title).toBe("Descriere");
  });

  it("aruncă eroare clară dacă nu există candidat", () => {
    expect(() => parseGeminiResponse({ candidates: [] })).toThrow(/raspuns gol/i);
  });
});
