import { Subscription, SubscriptionTier } from "./core";

export interface CreateSubscriptionRequest {
  tier: SubscriptionTier;
  payment_method: string;
  payment_gateway_id: string;
}

export interface UpdateSubscriptionRequest {
  tier?: SubscriptionTier;
  cancel_at_period_end?: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'upi' | 'netbanking' | 'wallet';
  last_four?: string;
  brand?: string;
  expiry_month?: number;
  expiry_year?: number;
  name?: string;
  is_default: boolean;
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'requires_payment_method' | 'requires_confirmation' | 'requires_action' | 'processing' | 'requires_capture' | 'canceled' | 'succeeded';
  client_secret?: string;
  payment_method?: string;
  created_at: string;
}

export interface RazorpayOrder {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
  status: 'created' | 'attempted' | 'paid';
  notes?: Record<string, string>;
  created_at: string;
}

export interface WebhookEvent {
  id: string;
  type: string;
  payload: any;
  created_at: string;
}

export interface BillingAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface TaxInfo {
  tax_id?: string;
  tax_type?: string;
}

export interface InvoiceItem {
  amount: number;
  currency: string;
  description: string;
  quantity: number;
}