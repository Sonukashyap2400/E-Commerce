# 🚀 Deployment Guide

## Deployment Order
1. Deploy Server (Backend) first
2. Deploy Client (Frontend)
3. Deploy Admin Panel

---

## 1. Server Deployment (Vercel/Railway)

### Option A: Vercel
```bash
cd server
vercel
```

**Environment Variables (Add in Vercel Dashboard):**
```
MONGODB_URL=your_mongodb_connection_string
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_SECRET_ID=your_razorpay_secret
CURRENCY=INR
FRONTEND_URL=your_client_url (add after client deployment)
```

### Option B: Railway (Recommended for Backend)
1. Go to railway.app
2. New Project → Deploy from GitHub
3. Select server folder
4. Add environment variables
5. Deploy

**Railway is better for backend because:**
- Always running (not serverless)
- Better for MongoDB connections
- No cold starts

---

## 2. Client Deployment (Vercel)

```bash
cd client
vercel
```

**Environment Variables (Add in Vercel Dashboard):**
```
VITE_BACKEND_URL=your_server_url (from step 1)
VITE_RAZORPAY_KEY_ID=your_razorpay_key
```

**After deployment:**
- Copy the client URL
- Update `FRONTEND_URL` in server environment variables

---

## 3. Admin Deployment (Vercel)

```bash
cd Admin
vercel
```

**Environment Variables (Add in Vercel Dashboard):**
```
VITE_BACKEND_URL=your_server_url (from step 1)
```

---

## Quick Deployment Steps

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin your_repo_url
git push -u origin main
```

### 2. Deploy Server
- Go to vercel.com or railway.app
- Import GitHub repo
- Select `server` folder
- Add environment variables
- Deploy
- Copy server URL

### 3. Deploy Client
- Go to vercel.com
- Import GitHub repo
- Select `client` folder
- Add environment variables (use server URL)
- Deploy
- Copy client URL

### 4. Update Server
- Go back to server deployment
- Add `FRONTEND_URL` environment variable
- Redeploy

### 5. Deploy Admin
- Go to vercel.com
- Import GitHub repo
- Select `Admin` folder
- Add environment variables (use server URL)
- Deploy

---

## Important Notes

### CORS Configuration
Update server CORS to allow your deployed URLs:

```javascript
// server.js
const cors = require('cors');

app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
    'your_client_url',
    'your_admin_url'
  ],
  credentials: true
}));
```

### MongoDB Atlas
- Use MongoDB Atlas (cloud) for production
- Whitelist all IPs (0.0.0.0/0) for serverless
- Or use specific Vercel/Railway IPs

### Cloudinary
- Already cloud-based, no changes needed

### Razorpay
- Use production keys for live deployment
- Test keys for development

---

## Troubleshooting

### Issue: CORS Error
**Solution:** Add deployed URLs to CORS whitelist in server

### Issue: MongoDB Connection Failed
**Solution:** 
- Check MongoDB Atlas IP whitelist
- Verify connection string
- Use MongoDB Atlas (not local)

### Issue: Environment Variables Not Working
**Solution:**
- Redeploy after adding env vars
- Check variable names (VITE_ prefix for Vite)

### Issue: 404 on Refresh
**Solution:** Already handled in vercel.json

---

## Post-Deployment Checklist

- [ ] Server deployed and running
- [ ] Client deployed and accessible
- [ ] Admin deployed and accessible
- [ ] All environment variables set
- [ ] CORS configured correctly
- [ ] MongoDB connection working
- [ ] Cloudinary uploads working
- [ ] Razorpay payments working
- [ ] Admin login working
- [ ] User registration/login working
- [ ] Products displaying
- [ ] Cart operations working
- [ ] Orders placing successfully

---

## URLs Structure

```
Server:   https://your-server.vercel.app
Client:   https://your-client.vercel.app
Admin:    https://your-admin.vercel.app
```

---

**Good luck with deployment! 🚀**
