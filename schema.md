# ShaadiBazaar Database Schema

## Collections/Tables Structure

### 1. Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  phone: String,
  password: String (hashed),
  role: String (customer/vendor/admin),
  avatar: String,
  address: {
    street: String,
    city: String,
    state: String,
    pincode: String,
    country: String
  },
  createdAt: Date,
  updatedAt: Date,
  isActive: Boolean
}
```

### 2. Vendors Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to Users),
  businessName: String,
  category: String,
  subcategory: String,
  description: String,
  images: [String],
  rating: Number (0-5),
  totalReviews: Number,
  priceRange: {
    min: Number,
    max: Number
  },
  location: {
    city: String,
    address: String,
    coordinates: { lat: Number, lng: Number }
  },
  packages: [ObjectId],
  availability: [{
    date: Date,
    available: Boolean
  }],
  verified: Boolean,
  approvedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### 3. Categories Collection
```javascript
{
  _id: ObjectId,
  name: String,
  icon: String,
  description: String,
  image: String,
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 4. Packages Collection
```javascript
{
  _id: ObjectId,
  vendorId: ObjectId (reference to Vendors),
  name: String,
  description: String,
  price: Number,
  features: [String],
  duration: String,
  guestCapacity: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 5. Bookings Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  vendorId: ObjectId,
  packageId: ObjectId,
  eventDate: Date,
  eventType: String,
  guestCount: Number,
  deliveryAddress: {
    street: String,
    city: String,
    pincode: String
  },
  totalAmount: Number,
  status: String (pending/confirmed/completed/cancelled),
  notes: String,
  createdAt: Date,
  updatedAt: Date,
  completedAt: Date
}
```

### 6. Payments Collection
```javascript
{
  _id: ObjectId,
  bookingId: ObjectId,
  userId: ObjectId,
  amount: Number,
  paymentMethod: String (upi/card/wallet/cod),
  transactionId: String,
  status: String (pending/completed/failed/refunded),
  paymentDate: Date,
  refundDate: Date,
  refundAmount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 7. Orders Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  items: [{
    vendorId: ObjectId,
    packageId: ObjectId,
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  tax: Number,
  discount: Number,
  finalAmount: Number,
  status: String (pending/processing/completed/cancelled),
  paymentId: ObjectId,
  invoicePDF: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 8. Reviews Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  vendorId: ObjectId,
  bookingId: ObjectId,
  rating: Number (1-5),
  title: String,
  comment: String,
  photos: [String],
  helpfulCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 9. Wishlist Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  items: [{
    vendorId: ObjectId,
    addedAt: Date
  }],
  updatedAt: Date
}
```

### 10. Plans Collection (Subscription)
```javascript
{
  _id: ObjectId,
  name: String (Bronze/Silver/Gold/Platinum),
  price: Number,
  duration: Number (days),
  features: [String],
  vendorLimit: Number,
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 11. UserSubscriptions Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  planId: ObjectId,
  startDate: Date,
  endDate: Date,
  status: String (active/expired/cancelled),
  autoRenew: Boolean,
  paymentId: ObjectId,
  createdAt: Date,
  updatedAt: Date
}
```

### 12. Admin Settings Collection
```javascript
{
  _id: ObjectId,
  platformCommission: Number,
  maxUploadSize: Number,
  maintenanceMode: Boolean,
  settings: {
    siteName: String,
    logo: String,
    supportEmail: String,
    supportPhone: String
  },
  updatedAt: Date,
  updatedBy: ObjectId
}
```

### 13. Notifications Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  type: String (order/payment/message/promotion),
  title: String,
  message: String,
  link: String,
  read: Boolean,
  createdAt: Date
}
```

---

## Indexes Required

```javascript
// Performance optimization indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ role: 1 });

db.vendors.createIndex({ userId: 1 });
db.vendors.createIndex({ category: 1 });
db.vendors.createIndex({ city: 1 });
db.vendors.createIndex({ rating: -1 });

db.bookings.createIndex({ userId: 1 });
db.bookings.createIndex({ vendorId: 1 });
db.bookings.createIndex({ eventDate: 1 });
db.bookings.createIndex({ status: 1 });

db.payments.createIndex({ bookingId: 1 });
db.payments.createIndex({ userId: 1 });
db.payments.createIndex({ status: 1 });

db.reviews.createIndex({ vendorId: 1 });
db.reviews.createIndex({ userId: 1 });

db.orders.createIndex({ userId: 1 });
db.orders.createIndex({ status: 1 });
db.orders.createIndex({ createdAt: -1 });

db.wishlist.createIndex({ userId: 1 });

db.notifications.createIndex({ userId: 1 });
db.notifications.createIndex({ read: 1 });
db.notifications.createIndex({ createdAt: -1 });
```

---

## Sample Data

### Bronze Package
```javascript
{
  name: "Bronze Package",
  price: 50000,
  features: ["Basic vendor access", "Up to 50 vendors", "Chat support", "PDF invoices", "1 month access"]
}
```

### Silver Package
```javascript
{
  name: "Silver Package",
  price: 150000,
  features: ["All Bronze features", "Unlimited vendors", "AI Planner", "Priority support", "3 months access"]
}
```

### Gold Package
```javascript
{
  name: "Gold Package",
  price: 300000,
  features: ["All Silver features", "AI Chatbot", "Dedicated manager", "Video calls", "6 months access"]
}
```

### Platinum Package
```javascript
{
  name: "Platinum Package",
  price: 500000,
  features: ["All Gold features", "Exclusive vendors", "White-glove service", "24/7 concierge", "1 year access"]
}
```

---

## Relationships

```
Users
├── Vendors (1-to-many)
├── Bookings (1-to-many)
├── Payments (1-to-many)
├── Orders (1-to-many)
├── Reviews (1-to-many)
├── Wishlist (1-to-1)
├── UserSubscriptions (1-to-many)
└── Notifications (1-to-many)

Vendors
├── Packages (1-to-many)
├── Bookings (1-to-many)
├── Reviews (1-to-many)
└── Category (many-to-1)

Bookings
├── User (many-to-1)
├── Vendor (many-to-1)
├── Package (many-to-1)
├── Payment (1-to-1)
└── Reviews (1-to-1)

Orders
├── User (many-to-1)
├── Payment (many-to-1)
└── Items (many OrderItems)

Categories
└── Vendors (1-to-many)

Plans
└── UserSubscriptions (1-to-many)
```

---

Ready for MongoDB, MySQL, PostgreSQL, or Firebase integration!
