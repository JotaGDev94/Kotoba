// Textos de la interfaz que dependen del idioma estudiado.
import { state } from './store.js';

const LANGS = {
  ja: { name: 'japonés', native: 'un japonés', placeholder: '日本語で…', writing: 'はじめまして。わたしは…', doubt: 'は y が', test: 'こんにちは。日本語[にほんご]の勉強[べんきょう]、頑張[がんば]りましょう！', self: '日本語', official: 'del JLPT' },
  en: { name: 'inglés', native: 'un británico', placeholder: 'In English…', word: 'English…', writing: 'Hi! My name is…', doubt: 'make y do', test: 'Hello! Let\'s study English together.', self: 'English', official: 'de Cambridge', voice: 'English (United Kingdom)' },
  fr: { name: 'francés', native: 'un francés', placeholder: 'En français…', word: 'Français…', writing: 'Bonjour ! Je m’appelle…', doubt: 'c’est y il est', test: 'Bonjour ! Apprenons le français ensemble.', self: 'français', official: 'del DELF', voice: 'Français (France)' },
};
export const langInfo = (lang = state.settings.lang) => LANGS[lang] || LANGS.en;
