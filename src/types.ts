/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CorporateValue {
  id: string;
  title: string;
  englishTitle: string;
  iconName: string;
  description: string;
  longDescription: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  iconName: string;
  description: string;
  longDescription: string;
  availability: string;
  features: string[];
}

export interface StakeholderImpact {
  id: string;
  target: string;
  badge: string;
  iconName: string;
  title: string;
  benefits: string[];
}

export interface FeedbackItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  message: string;
  timestamp: string;
  isCustom?: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  timestamp: string;
}
