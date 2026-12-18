import { describe, expect, it } from 'vitest';
import { analyzeHealthQuery, detectRiskLevel, matchDiseases } from './aiEngine';

describe('aiEngine', () => {
  it('detects urgent risk for chest pain or difficulty breathing', () => {
    const result = analyzeHealthQuery('I have severe chest pain and difficulty breathing', 'en');
    expect(result.riskLevel).toBe('urgent');
    expect(result.pipelineTrace).toHaveLength(5);
  });

  it('matches dengue for mosquito and severe joint pain query', () => {
    const matched = matchDiseases('High fever and severe joint pain from mosquito bite');
    expect(matched[0].id).toBe('dengue');
    expect(detectRiskLevel('High fever and severe joint pain', matched)).toBe('moderate');
  });

  it('returns localized Telugu response when lang is te', () => {
    const result = analyzeHealthQuery('జ్వరం మరియు దగ్గు', 'te');
    expect(result.summary).toContain('మీ ప్రశ్న ఆధారంగా');
    expect(result.selfCareTips.length).toBeGreaterThan(0);
  });

  it('returns localized Hindi response when lang is hi', () => {
    const result = analyzeHealthQuery('बुखार और खांसी', 'hi');
    expect(result.summary).toContain('आपके प्रश्न के आधार पर');
    expect(result.seekHelpWhen.length).toBeGreaterThan(0);
  });
});
