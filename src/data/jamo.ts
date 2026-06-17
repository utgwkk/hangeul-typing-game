import type { Prompt } from './types';

/**
 * 字母モードのお題: ハングルの最小構成単位（字母）リスト。
 * 子音（자음）19字 + 単純母音（모음）14字。
 * meaning には字母の韓国語名称を設定する。
 */
const JAMO_ENTRIES: readonly { jamo: string; name: string }[] = [
  // 기본 자음 (Basic consonants)
  { jamo: 'ㄱ', name: '기역' },
  { jamo: 'ㄴ', name: '니은' },
  { jamo: 'ㄷ', name: '디귿' },
  { jamo: 'ㄹ', name: '리을' },
  { jamo: 'ㅁ', name: '미음' },
  { jamo: 'ㅂ', name: '비읍' },
  { jamo: 'ㅅ', name: '시옷' },
  { jamo: 'ㅇ', name: '이응' },
  { jamo: 'ㅈ', name: '지읒' },
  { jamo: 'ㅊ', name: '치읓' },
  { jamo: 'ㅋ', name: '키읔' },
  { jamo: 'ㅌ', name: '티읕' },
  { jamo: 'ㅍ', name: '피읖' },
  { jamo: 'ㅎ', name: '히읗' },
  // 쌍자음 (Tensed consonants)
  { jamo: 'ㄲ', name: '쌍기역' },
  { jamo: 'ㄸ', name: '쌍디귿' },
  { jamo: 'ㅃ', name: '쌍비읍' },
  { jamo: 'ㅆ', name: '쌍시옷' },
  { jamo: 'ㅉ', name: '쌍지읒' },
  // 단순 모음 (Simple vowels)
  { jamo: 'ㅏ', name: 'ㅏ' },
  { jamo: 'ㅑ', name: 'ㅑ' },
  { jamo: 'ㅓ', name: 'ㅓ' },
  { jamo: 'ㅕ', name: 'ㅕ' },
  { jamo: 'ㅗ', name: 'ㅗ' },
  { jamo: 'ㅛ', name: 'ㅛ' },
  { jamo: 'ㅜ', name: 'ㅜ' },
  { jamo: 'ㅠ', name: 'ㅠ' },
  { jamo: 'ㅡ', name: 'ㅡ' },
  { jamo: 'ㅣ', name: 'ㅣ' },
  { jamo: 'ㅐ', name: 'ㅐ' },
  { jamo: 'ㅔ', name: 'ㅔ' },
  { jamo: 'ㅒ', name: 'ㅒ' },
  { jamo: 'ㅖ', name: 'ㅖ' },
] as const;

export const JAMO_PROMPTS: readonly Prompt[] = JAMO_ENTRIES.map(({ jamo, name }) => ({
  text: jamo,
  meaning: { ja: name, ko: name },
}));
