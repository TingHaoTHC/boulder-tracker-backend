const request = require('supertest');
const app = require('./index');
const { isValidGrade, convertVToFont, calculateStats } = require('./boulderLib');

describe('Boulder Tracker API Tests', () => {
  // Test 1: Health Check
  it('should return 200 on the root health check endpoint', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.text).toContain('Boulder Tracker Backend API is running!');
  });

  // Test 2: Weather API Integration
  it('should fetch weather data from Open-Meteo integration', async () => {
    const res = await request(app).get('/api/weather');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('temperature');
    expect(res.body).toHaveProperty('windspeed');
  });
});

describe('BoulderLib Unit Tests', () => {
  // Test 3: Valid V-scale grade check
  it('should validate standard V-scale grades correctly', () => {
    expect(isValidGrade('V4')).toBe(true);
    expect(isValidGrade('v8')).toBe(true);
  });

  // Test 4: Invalid grade rejection
  it('should reject invalid or malformed grade inputs', () => {
    expect(isValidGrade('fefe')).toBe(false);
    expect(isValidGrade('V99')).toBe(false);
  });

  // Test 5: V-scale to Font scale conversion
  it('should convert V-scale grades to Font equivalents', () => {
    expect(convertVToFont('V4')).toEqual('6B+');
    expect(convertVToFont('V8')).toEqual('7B+');
    expect(convertVToFont('invalid')).toBeNull();
  });

  // Test 6: Session statistics calculation
  it('should calculate total climbs, sent count, projects, and send rate', () => {
    const sampleClimbs = [
      { name: 'Midnight Lightning', grade: 'V8', status: 'Sent' },
      { name: 'Grass is greener', grade: 'V9', status: 'Project' }
    ];
    expect(calculateStats(sampleClimbs)).toEqual({
      total: 2,
      sent: 1,
      projects: 1,
      sendRate: 50
    });
  });
});
