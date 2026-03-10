// ØLIV Channel API Routes
// Endpoints til integration med Coreday Overnatning system

module.exports = function(app) {
  const express = require('express');
  
  // Middleware til API key authentication
  const authenticateAPIKey = (req, res, next) => {
    const apiKey = req.headers['x-api-key'] || req.query.apiKey;
    const validKey = process.env.COREDAY_API_KEY || 'temp-key-change-in-production';
    
    if (apiKey === validKey) {
      next();
    } else {
      res.status(401).json({ error: 'Unauthorized: Invalid API key' });
    }
  };

  // GET /api/channel/availability - Hent ledige værelser/units
  app.get('/api/channel/availability', authenticateAPIKey, async (req, res) => {
    try {
      const { from, to, roomId } = req.query;
      
      if (!from || !to) {
        return res.status(400).json({ 
          error: 'Missing required parameters: from, to dates' 
        });
      }

      // TODO: Erstat med faktisk database query
      // For nu returnerer vi mock data
      const availability = {
        channel: 'oeliv',
        from,
        to,
        rooms: [
          {
            id: 'room-1',
            name: 'Standard Room',
            available: true,
            availableDates: generateAvailableDates(from, to)
          },
          {
            id: 'room-2', 
            name: 'Deluxe Room',
            available: true,
            availableDates: generateAvailableDates(from, to)
          }
        ]
      };

      res.json(availability);
    } catch (error) {
      console.error('Availability API error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // POST /api/channel/booking - Modtag booking fra Coreday
  app.post('/api/channel/booking', authenticateAPIKey, async (req, res) => {
    try {
      const { externalId, roomId, checkIn, checkOut, guest, totalPrice } = req.body;
      
      if (!externalId || !roomId || !checkIn || !checkOut || !guest) {
        return res.status(400).json({
          error: 'Missing required fields'
        });
      }

      // TODO: Gem booking i ØLIV database
      const booking = {
        id: `oeliv-${Date.now()}`,
        externalId,
        roomId,
        checkIn,
        checkOut,
        guest,
        totalPrice,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      };

      console.log('Booking created:', booking);

      res.status(201).json({
        success: true,
        booking
      });
    } catch (error) {
      console.error('Booking API error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // PUT /api/channel/booking/:id - Opdater booking
  app.put('/api/channel/booking/:id', authenticateAPIKey, async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;

      // TODO: Opdater booking i database
      console.log(`Updating booking ${id}:`, updates);

      res.json({
        success: true,
        booking: { id, ...updates, updatedAt: new Date().toISOString() }
      });
    } catch (error) {
      console.error('Update booking error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // DELETE /api/channel/booking/:id - Annuller booking
  app.delete('/api/channel/booking/:id', authenticateAPIKey, async (req, res) => {
    try {
      const { id } = req.params;
      
      // TODO: Slet/annuller booking i database
      console.log(`Cancelling booking ${id}`);

      res.json({
        success: true,
        message: 'Booking cancelled'
      });
    } catch (error) {
      console.error('Cancel booking error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Webhook endpoint - Coreday notificerer ØLIV om ændringer
  app.post('/api/channel/webhook', authenticateAPIKey, async (req, res) => {
    try {
      const { event, data } = req.body;
      
      console.log(`Webhook received: ${event}`, data);

      switch (event) {
        case 'booking.created':
          // Handle ny booking fra Coreday
          break;
        case 'booking.updated':
          // Handle booking opdatering
          break;
        case 'booking.cancelled':
          // Handle booking annullering
          break;
        default:
          console.log('Unknown webhook event:', event);
      }

      res.json({ success: true, received: true });
    } catch (error) {
      console.error('Webhook error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Helper function
  function generateAvailableDates(from, to) {
    const dates = [];
    const start = new Date(from);
    const end = new Date(to);
    
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      dates.push(new Date(d).toISOString().split('T')[0]);
    }
    
    return dates;
  }
};
