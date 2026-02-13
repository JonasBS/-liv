/**
 * Coreday Webhook Service
 * 
 * Sends webhook notifications to Coreday when bookings or availability changes
 */

import { getChannelConfig } from './channelConfigService.js';

export async function sendCoredayWebhook(event, data) {
  try {
    const config = await getChannelConfig('coreday');
    
    if (!config || !config.enabled) {
      console.log('Coreday channel not configured or disabled, skipping webhook');
      return { success: false, reason: 'disabled' };
    }
    
    const settings = config.settings ? JSON.parse(config.settings) : {};
    const webhookUrl = settings.webhook_url;
    
    if (!webhookUrl) {
      console.log('No webhook URL configured for Coreday');
      return { success: false, reason: 'no_webhook_url' };
    }
    
    const payload = {
      channel: 'oeliv',
      event,
      data,
      timestamp: new Date().toISOString(),
    };
    
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.api_key || ''}`,
      },
      body: JSON.stringify(payload),
    });
    
    if (!response.ok) {
      console.error(`Webhook failed: ${response.status} ${response.statusText}`);
      return { success: false, reason: 'request_failed', status: response.status };
    }
    
    return { success: true };
  } catch (error) {
    console.error('Error sending Coreday webhook:', error);
    return { success: false, reason: 'error', error: error.message };
  }
}

export async function notifyBookingCreated(booking) {
  return await sendCoredayWebhook('booking.created', {
    externalBookingId: booking.id.toString(),
    externalProductId: booking.room_id.toString(),
    businessId: 'oeliv', // Would need to be dynamic in multi-tenant setup
    guestName: booking.guest_name,
    guestEmail: booking.guest_email,
    guestPhone: booking.guest_phone,
    guestCount: booking.guests,
    checkIn: booking.check_in,
    checkOut: booking.check_out,
    nights: calculateNights(booking.check_in, booking.check_out),
    baseAmount: booking.total_price,
    cleaningFee: 0,
    serviceFee: 0,
    taxAmount: 0,
    totalAmount: booking.total_price,
    status: booking.status,
    paymentStatus: booking.payment_status,
  });
}

export async function notifyBookingUpdated(booking) {
  return await sendCoredayWebhook('booking.updated', {
    externalBookingId: booking.id.toString(),
    status: booking.status,
    paymentStatus: booking.payment_status,
  });
}

export async function notifyBookingCancelled(booking) {
  return await sendCoredayWebhook('booking.cancelled', {
    externalBookingId: booking.id.toString(),
  });
}

export async function notifyAvailabilityChanged(roomId, dates) {
  return await sendCoredayWebhook('availability.changed', {
    externalProductId: roomId.toString(),
    dates,
  });
}

function calculateNights(checkIn, checkOut) {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
}
