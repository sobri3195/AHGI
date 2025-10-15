/**
 * AHGI Wearables - Fitbit Integration
 * Health data collection via Fitbit Web API
 */

const FitbitApiClient = require('fitbit-node');
const axios = require('axios');

class FitbitClient {
  constructor(config) {
    this.clientId = config.clientId;
    this.clientSecret = config.clientSecret;
    this.accessToken = config.accessToken;
    this.refreshToken = config.refreshToken;
    
    this.client = new FitbitApiClient({
      clientId: this.clientId,
      clientSecret: this.clientSecret,
      apiVersion: '1.2'
    });
  }

  /**
   * Generate authorization URL
   */
  getAuthorizationUrl(redirectUri, scope = ['activity', 'heartrate', 'sleep']) {
    return this.client.getAuthorizeUrl(scope.join(' '), redirectUri);
  }

  /**
   * Get access token from authorization code
   */
  async getAccessToken(code, redirectUri) {
    try {
      const result = await this.client.getAccessToken(code, redirectUri);
      
      this.accessToken = result.access_token;
      this.refreshToken = result.refresh_token;
      
      return {
        accessToken: result.access_token,
        refreshToken: result.refresh_token,
        expiresIn: result.expires_in,
        userId: result.user_id
      };
    } catch (error) {
      console.error('Fitbit auth error:', error);
      throw error;
    }
  }

  /**
   * Refresh access token
   */
  async refreshAccessToken() {
    try {
      const result = await this.client.refreshAccessToken(this.accessToken, this.refreshToken);
      
      this.accessToken = result.access_token;
      this.refreshToken = result.refresh_token;
      
      return {
        accessToken: result.access_token,
        refreshToken: result.refresh_token
      };
    } catch (error) {
      console.error('Token refresh error:', error);
      throw error;
    }
  }

  /**
   * Get user profile
   */
  async getUserProfile() {
    try {
      const response = await this.client.get('/profile.json', this.accessToken);
      return response[0];
    } catch (error) {
      console.error('Get profile error:', error);
      throw error;
    }
  }

  /**
   * Get heart rate data
   */
  async getHeartRate(date = 'today', period = '1d') {
    try {
      const endpoint = `/activities/heart/date/${date}/${period}.json`;
      const response = await this.client.get(endpoint, this.accessToken);
      
      return {
        date: response[0]['activities-heart'][0].dateTime,
        restingHeartRate: response[0]['activities-heart'][0].value.restingHeartRate,
        heartRateZones: response[0]['activities-heart'][0].value.heartRateZones,
        intradayData: response[0]['activities-heart-intraday']?.dataset || []
      };
    } catch (error) {
      console.error('Get heart rate error:', error);
      throw error;
    }
  }

  /**
   * Get activity data (steps, distance, calories)
   */
  async getActivity(date = 'today') {
    try {
      const endpoint = `/activities/date/${date}.json`;
      const response = await this.client.get(endpoint, this.accessToken);
      
      const summary = response[0].summary;
      
      return {
        date: response[0].date,
        steps: summary.steps,
        distance: summary.distances[0]?.distance || 0,
        calories: summary.caloriesOut,
        activeMinutes: summary.veryActiveMinutes + summary.fairlyActiveMinutes,
        floors: summary.floors || 0
      };
    } catch (error) {
      console.error('Get activity error:', error);
      throw error;
    }
  }

  /**
   * Get sleep data
   */
  async getSleep(date = 'today') {
    try {
      const endpoint = `/sleep/date/${date}.json`;
      const response = await this.client.get(endpoint, this.accessToken);
      
      if (!response[0].sleep || response[0].sleep.length === 0) {
        return null;
      }
      
      const sleep = response[0].sleep[0];
      
      return {
        date: sleep.dateOfSleep,
        duration: sleep.duration,
        efficiency: sleep.efficiency,
        minutesAsleep: sleep.minutesAsleep,
        minutesAwake: sleep.minutesAwake,
        timeInBed: sleep.timeInBed,
        stages: sleep.levels?.summary || null,
        startTime: sleep.startTime,
        endTime: sleep.endTime
      };
    } catch (error) {
      console.error('Get sleep error:', error);
      throw error;
    }
  }

  /**
   * Get SpO2 data (oxygen saturation)
   */
  async getSpO2(date = 'today') {
    try {
      const endpoint = `/spo2/date/${date}.json`;
      const response = await this.client.get(endpoint, this.accessToken);
      
      return {
        date: date,
        value: response[0].value
      };
    } catch (error) {
      // SpO2 might not be available on all devices
      console.warn('SpO2 data not available');
      return null;
    }
  }

  /**
   * Get breathing rate (respiratory rate)
   */
  async getBreathingRate(date = 'today') {
    try {
      const endpoint = `/br/date/${date}.json`;
      const response = await this.client.get(endpoint, this.accessToken);
      
      return {
        date: date,
        breathingRate: response[0].value.breathingRate
      };
    } catch (error) {
      console.warn('Breathing rate data not available');
      return null;
    }
  }

  /**
   * Get comprehensive health snapshot
   */
  async getHealthSnapshot(date = 'today') {
    try {
      const [profile, heartRate, activity, sleep, spo2, breathingRate] = await Promise.allSettled([
        this.getUserProfile(),
        this.getHeartRate(date),
        this.getActivity(date),
        this.getSleep(date),
        this.getSpO2(date),
        this.getBreathingRate(date)
      ]);
      
      return {
        profile: profile.status === 'fulfilled' ? profile.value : null,
        heartRate: heartRate.status === 'fulfilled' ? heartRate.value : null,
        activity: activity.status === 'fulfilled' ? activity.value : null,
        sleep: sleep.status === 'fulfilled' ? sleep.value : null,
        spo2: spo2.status === 'fulfilled' ? spo2.value : null,
        breathingRate: breathingRate.status === 'fulfilled' ? breathingRate.value : null,
        timestamp: new Date().toISOString(),
        date: date
      };
    } catch (error) {
      console.error('Error getting health snapshot:', error);
      throw error;
    }
  }

  /**
   * Subscribe to notifications (webhooks)
   */
  async subscribeToNotifications(subscriberId, collectionPath = 'activities') {
    try {
      const endpoint = `/apiSubscriptions/${subscriberId}-${collectionPath}.json`;
      const response = await this.client.post(endpoint, this.accessToken);
      
      return response[0];
    } catch (error) {
      console.error('Subscribe error:', error);
      throw error;
    }
  }

  /**
   * Unsubscribe from notifications
   */
  async unsubscribeFromNotifications(subscriberId, collectionPath = 'activities') {
    try {
      const endpoint = `/apiSubscriptions/${subscriberId}-${collectionPath}.json`;
      await this.client.delete(endpoint, this.accessToken);
    } catch (error) {
      console.error('Unsubscribe error:', error);
      throw error;
    }
  }

  /**
   * Analyze health trends for TB monitoring
   */
  async analyzeTBHealthTrends(days = 7) {
    const trends = {
      heartRate: [],
      activity: [],
      sleep: [],
      alerts: []
    };
    
    // Get data for past N days
    const dates = this._generateDateRange(days);
    
    for (const date of dates) {
      try {
        const [heartRate, activity, sleep] = await Promise.allSettled([
          this.getHeartRate(date),
          this.getActivity(date),
          this.getSleep(date)
        ]);
        
        if (heartRate.status === 'fulfilled') {
          trends.heartRate.push({
            date,
            resting: heartRate.value.restingHeartRate
          });
        }
        
        if (activity.status === 'fulfilled') {
          trends.activity.push({
            date,
            steps: activity.value.steps,
            activeMinutes: activity.value.activeMinutes
          });
        }
        
        if (sleep.status === 'fulfilled' && sleep.value) {
          trends.sleep.push({
            date,
            duration: sleep.value.minutesAsleep,
            efficiency: sleep.value.efficiency
          });
        }
      } catch (error) {
        console.error(`Error fetching data for ${date}:`, error);
      }
    }
    
    // Analyze for TB-related concerns
    trends.alerts = this._generateTBAlerts(trends);
    
    return trends;
  }

  _generateDateRange(days) {
    const dates = [];
    const today = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      dates.push(date.toISOString().split('T')[0]);
    }
    
    return dates;
  }

  _generateTBAlerts(trends) {
    const alerts = [];
    
    // Check for elevated resting heart rate
    if (trends.heartRate.length > 0) {
      const avgHeartRate = trends.heartRate.reduce((sum, item) => sum + item.resting, 0) / trends.heartRate.length;
      if (avgHeartRate > 80) {
        alerts.push({
          type: 'elevated_heart_rate',
          severity: 'medium',
          message: `Average resting heart rate is ${avgHeartRate.toFixed(0)} bpm (elevated)`,
          recommendation: 'Monitor closely. Elevated heart rate can indicate infection or stress.'
        });
      }
    }
    
    // Check for decreased activity
    if (trends.activity.length > 0) {
      const avgSteps = trends.activity.reduce((sum, item) => sum + item.steps, 0) / trends.activity.length;
      if (avgSteps < 3000) {
        alerts.push({
          type: 'low_activity',
          severity: 'medium',
          message: `Average daily steps: ${avgSteps.toFixed(0)} (low)`,
          recommendation: 'Low activity may indicate fatigue or illness. Encourage light exercise if tolerated.'
        });
      }
    }
    
    // Check for poor sleep
    if (trends.sleep.length > 0) {
      const avgSleep = trends.sleep.reduce((sum, item) => sum + item.duration, 0) / trends.sleep.length;
      const avgEfficiency = trends.sleep.reduce((sum, item) => sum + item.efficiency, 0) / trends.sleep.length;
      
      if (avgSleep < 360) { // Less than 6 hours
        alerts.push({
          type: 'insufficient_sleep',
          severity: 'high',
          message: `Average sleep: ${(avgSleep / 60).toFixed(1)} hours (insufficient)`,
          recommendation: 'Poor sleep affects TB recovery. Ensure adequate rest.'
        });
      }
      
      if (avgEfficiency < 85) {
        alerts.push({
          type: 'poor_sleep_quality',
          severity: 'medium',
          message: `Sleep efficiency: ${avgEfficiency.toFixed(0)}% (poor)`,
          recommendation: 'Frequent waking may indicate night sweats or discomfort. Monitor for TB symptoms.'
        });
      }
    }
    
    return alerts;
  }
}

module.exports = FitbitClient;

