# CarryKaro E-commerce Platform

## Project Overview

CarryKaro is a sustainability-focused e-commerce platform specializing in eco-friendly bags with integrated advertising features. The platform combines environmental consciousness with innovative business models to make sustainability affordable and accessible.

## 🏗️ Architecture & Tech Stack

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS for responsive design
- **Routing**: React Router for SPA navigation
- **State Management**: React Context API for cart and authentication
- **Icons**: Lucide React for consistent iconography

### Backend Architecture (Production Plan)
- **Framework**: Django 4.2+ with Django REST Framework
- **Database**: MongoDB with Djongo ODM
- **Authentication**: Django Auth + Google OAuth 2.0
- **Payment Processing**: Razorpay/Stripe integration
- **File Storage**: AWS S3 for product images

### Deployment Strategy
- **Frontend**: Vercel for static hosting with edge functions
- **Backend**: AWS EC2/Digital Ocean for Django API
- **Database**: MongoDB Atlas for managed database hosting
- **CDN**: Cloudflare for global content delivery

## 📊 Database Schema Design

### MongoDB Collections Structure

#### Users Collection
```javascript
{
  _id: ObjectId,
  email: String (unique),
  password_hash: String,
  first_name: String,
  last_name: String,
  phone: String,
  addresses: [{
    type: String, // 'home', 'work', 'other'
    street: String,
    city: String,
    state: String,
    zip_code: String,
    country: String,
    is_default: Boolean
  }],
  created_at: Date,
  updated_at: Date,
  is_active: Boolean,
  email_verified: Boolean,
  oauth_providers: [String] // ['google', 'facebook']
}
```

#### Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  capacity: String, // '1kg', '2-3kg', '5kg'
  category: String,
  images: [String], // URLs to product images
  materials: [String], // eco-friendly materials used
  dimensions: {
    length: Number,
    width: Number,
    height: Number
  },
  weight: Number,
  stock_quantity: Number,
  is_active: Boolean,
  is_featured: Boolean,
  advertising: {
    has_ad_space: Boolean,
    qr_code_enabled: Boolean,
    sponsored_by: String,
    ad_revenue_share: Number
  },
  seo: {
    meta_title: String,
    meta_description: String,
    keywords: [String]
  },
  sustainability_score: Number,
  created_at: Date,
  updated_at: Date
}
```

#### Orders Collection
```javascript
{
  _id: ObjectId,
  order_number: String,
  user_id: ObjectId,
  items: [{
    product_id: ObjectId,
    product_name: String,
    quantity: Number,
    price: Number,
    capacity: String
  }],
  subtotal: Number,
  tax_amount: Number,
  shipping_cost: Number,
  discount_amount: Number,
  total_amount: Number,
  status: String, // 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'
  payment: {
    method: String, // 'card', 'upi', 'cod'
    status: String, // 'pending', 'completed', 'failed'
    transaction_id: String,
    gateway: String // 'razorpay', 'stripe'
  },
  shipping_address: Object,
  tracking_info: {
    courier: String,
    tracking_number: String,
    estimated_delivery: Date
  },
  created_at: Date,
  updated_at: Date
}
```

#### Advertisements Collection
```javascript
{
  _id: ObjectId,
  company_name: String,
  contact_email: String,
  ad_content: {
    logo_url: String,
    tagline: String,
    website_url: String,
    qr_code_data: String
  },
  campaign: {
    start_date: Date,
    end_date: Date,
    budget: Number,
    target_bags: Number
  },
  products: [ObjectId], // products featuring this ad
  metrics: {
    impressions: Number,
    qr_scans: Number,
    website_clicks: Number
  },
  status: String, // 'active', 'paused', 'expired'
  created_at: Date
}
```

## 🔧 API Endpoints Documentation

### Authentication Endpoints
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `POST /api/auth/google/` - Google OAuth login
- `POST /api/auth/refresh/` - Refresh JWT token
- `POST /api/auth/forgot-password/` - Password reset

### Product Endpoints
- `GET /api/products/` - List all products with filters
- `GET /api/products/{id}/` - Get product details
- `POST /api/products/` - Create product (admin)
- `PUT /api/products/{id}/` - Update product (admin)
- `DELETE /api/products/{id}/` - Delete product (admin)
- `GET /api/products/featured/` - Get featured products

### Cart & Order Endpoints
- `GET /api/cart/` - Get user's cart
- `POST /api/cart/add/` - Add item to cart
- `PUT /api/cart/update/` - Update cart item quantity
- `DELETE /api/cart/remove/{item_id}/` - Remove item from cart
- `POST /api/orders/` - Create new order
- `GET /api/orders/` - Get user's orders
- `GET /api/orders/{id}/` - Get order details

### Payment Endpoints
- `POST /api/payment/create-intent/` - Create payment intent
- `POST /api/payment/confirm/` - Confirm payment
- `POST /api/webhooks/razorpay/` - Razorpay webhook
- `POST /api/webhooks/stripe/` - Stripe webhook

### Admin Endpoints
- `GET /api/admin/dashboard/` - Dashboard statistics
- `GET /api/admin/orders/` - All orders management
- `PUT /api/admin/orders/{id}/status/` - Update order status
- `GET /api/admin/users/` - User management
- `GET /api/admin/analytics/` - Sales and user analytics

## 🚀 Implementation Timeline

### Phase 1: Foundation (Weeks 1-2)
- Set up Django project structure
- Configure MongoDB with Djongo
- Implement user authentication system
- Create basic product models and APIs
- Design responsive frontend layout

### Phase 2: Core E-commerce (Weeks 3-4)
- Implement product catalog and search
- Build shopping cart functionality
- Create checkout and order management
- Integrate payment gateways (Razorpay primary, Stripe backup)
- Add order tracking and notifications

### Phase 3: Advanced Features (Weeks 5-6)
- Develop QR code system for bags
- Build advertising management system
- Implement admin dashboard and analytics
- Add coupon and discount system
- Create customer review system

### Phase 4: Optimization & Launch (Weeks 7-8)
- Performance optimization and caching
- SEO implementation and testing
- Security audit and penetration testing
- Load testing and scalability improvements
- Production deployment and monitoring setup

## 💳 Payment Gateway Integration

### Razorpay Integration (Primary)
```python
# settings.py
RAZORPAY_KEY_ID = env('RAZORPAY_KEY_ID')
RAZORPAY_SECRET_KEY = env('RAZORPAY_SECRET_KEY')

# Payment processing
import razorpay
client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_SECRET_KEY))

# Create order
order_data = {
    'amount': int(total_amount * 100),  # Convert to paise
    'currency': 'INR',
    'receipt': order_id,
    'payment_capture': 1
}
razorpay_order = client.order.create(data=order_data)
```

### Stripe Integration (Backup)
```python
import stripe
stripe.api_key = settings.STRIPE_SECRET_KEY

# Create payment intent
intent = stripe.PaymentIntent.create(
    amount=int(total_amount * 100),
    currency='inr',
    metadata={'order_id': order_id}
)
```

## 📱 QR Code Tracking System

### QR Code Generation
```python
import qrcode
from io import BytesIO

def generate_qr_code(product_id, advertisement_id=None):
    qr_data = {
        'product_id': product_id,
        'advertisement_id': advertisement_id,
        'tracking_url': f'{settings.BASE_URL}/track/{product_id}'
    }
    
    qr = qrcode.QRCode(version=1, box_size=10, border=5)
    qr.add_data(json.dumps(qr_data))
    qr.make(fit=True)
    
    img = qr.make_image(fill_color="black", back_color="white")
    return img
```

### Analytics Tracking
```python
# Track QR code scans
class QRScanTracker(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    advertisement = models.ForeignKey(Advertisement, on_delete=models.SET_NULL, null=True)
    scanned_at = models.DateTimeField(auto_now_add=True)
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField()
    location_data = models.JSONField(null=True)
```

## 🔐 Security Measures

### Authentication Security
- JWT tokens with refresh mechanism
- Password hashing using Django's PBKDF2
- Google OAuth 2.0 integration
- Email verification for new accounts
- Rate limiting on login attempts

### Data Protection
- Input validation and sanitization
- SQL injection prevention through ODM
- XSS protection with Content Security Policy
- CSRF protection for all forms
- Secure HTTP headers implementation

### Payment Security
- PCI DSS compliance through payment gateways
- No storage of sensitive payment information
- Webhook signature verification
- SSL/TLS encryption for all transactions

## 📈 Analytics & Reporting

### Customer Analytics
- User acquisition and retention metrics
- Cart abandonment analysis
- Product popularity tracking
- Customer lifetime value calculation

### Business Intelligence
- Revenue tracking and forecasting
- Inventory turnover analysis
- Advertising effectiveness metrics
- Sustainability impact reporting

## 🌱 Sustainability Features

### Environmental Impact Tracking
- Carbon footprint calculation per order
- Plastic bag replacement metrics
- Material sourcing transparency
- Recycling program integration

### Advertising Revenue Model
- Revenue sharing with eco-friendly brands
- QR code engagement tracking
- Sponsored product placement
- Brand partnership management

## 🚧 Future Enhancements

### Mobile Application
- React Native app for iOS/Android
- Push notifications for orders
- Offline cart functionality
- Camera QR code scanning

### AI/ML Features
- Personalized product recommendations
- Dynamic pricing optimization
- Inventory demand forecasting
- Customer behavior analysis

### Sustainability Gamification
- Eco-points reward system
- Carbon footprint leaderboards
- Sustainability badges and achievements
- Community challenges and goals

## 🔧 Development Setup

### Prerequisites
- Node.js 18+
- Python 3.9+
- MongoDB 5.0+
- Redis (for caching)

### Environment Variables
```env
# Frontend
VITE_API_URL=http://localhost:8000/api
VITE_RAZORPAY_KEY_ID=your_razorpay_key

# Backend
SECRET_KEY=your_secret_key
DATABASE_URL=mongodb://localhost:27017/carrykaro
REDIS_URL=redis://localhost:6379
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_SECRET_KEY=your_razorpay_secret
GOOGLE_OAUTH_CLIENT_ID=your_google_client_id
EMAIL_HOST_PASSWORD=your_email_password
```

## 📝 Risk Assessment & Mitigation

### Technical Risks
- **Database Performance**: Implement indexing and query optimization
- **Payment Security**: Use established gateways and follow PCI compliance
- **Scalability**: Plan for horizontal scaling with load balancers

### Business Risks
- **Competition**: Focus on unique sustainability + advertising model
- **Supply Chain**: Establish multiple eco-material suppliers
- **Customer Acquisition**: Invest in digital marketing and partnerships

### Mitigation Strategies
- Regular security audits and penetration testing
- Comprehensive error logging and monitoring
- Automated backup and disaster recovery procedures
- Customer support system with live chat integration

This comprehensive plan provides a roadmap for building CarryKaro from MVP to full production, emphasizing sustainability, user experience, and business scalability.