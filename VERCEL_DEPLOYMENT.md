# 🚀 Vercel Deployment Guide

## ✅ Your Project is Ready for Vercel!

I've converted your project to be Vercel-compatible. Here's what was done:

### Changes Made:
1. ✅ Created `vercel.json` configuration file
2. ✅ Created `api/index.js` - Vercel serverless function
3. ✅ All 30 API endpoints ready for serverless deployment

---

## 📦 Deploy to Vercel (3 Steps)

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```

### Step 3: Deploy!
```bash
vercel
```

That's it! Follow the prompts:
- **Set up and deploy?** → Yes
- **Which scope?** → Your account
- **Link to existing project?** → No
- **Project name?** → hospital-api (or your choice)
- **Directory?** → `./` (current directory)
- **Override settings?** → No

---

## 🌐 After Deployment

Vercel will give you a URL like:
```
https://hospital-api-xyz.vercel.app
```

Test it:
```
https://hospital-api-xyz.vercel.app/health
https://hospital-api-xyz.vercel.app/api/doctors
https://hospital-api-xyz.vercel.app/api/departments
```

---

## 🔐 Environment Variables (IMPORTANT!)

For security, set your database URL as an environment variable:

### Option 1: Vercel Dashboard
1. Go to your project on Vercel dashboard
2. Click **Settings** → **Environment Variables**
3. Add:
   - **Name:** `DATABASE_URL`
   - **Value:** `postgresql://neondb_owner:npg_aL0hEmtJ1dwg@ep-purple-forest-ah2ty3hr-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require`
4. Click **Save**
5. **Redeploy** your app

### Option 2: Vercel CLI
```bash
vercel env add DATABASE_URL
```
Paste your connection string when prompted.

---

## 🎯 Update Your Voice Agent

After deployment, update your BHA voice agent to use the new URL:

**Old (Local):**
```
http://localhost:3000/api/doctors
```

**New (Vercel):**
```
https://your-app-name.vercel.app/api/doctors
```

---

## ⚡ Quick Commands

| Command | Purpose |
|---------|---------|
| `vercel` | Deploy to preview |
| `vercel --prod` | Deploy to production |
| `vercel logs` | View deployment logs |
| `vercel env ls` | List environment variables |
| `vercel domains` | Manage custom domains |

---

## 📊 Testing After Deployment

Test all endpoints:

```bash
# Health check
curl https://your-app.vercel.app/health

# Get doctors
curl https://your-app.vercel.app/api/doctors

# Get departments
curl https://your-app.vercel.app/api/departments

# Search doctors
curl -X POST https://your-app.vercel.app/api/doctors/search \
  -H "Content-Type: application/json" \
  -d '{"symptoms":"chest pain","specialty":"Cardiology"}'
```

---

## 🔧 Project Structure for Vercel

```
Sample_Api/
├── api/
│   └── index.js          ← Vercel serverless function
├── vercel.json           ← Vercel configuration
├── package.json          ← Dependencies
├── server.js             ← Still works locally
└── other files...
```

---

## 💡 Local vs Vercel

**Local Development:**
```bash
npm start
# → http://localhost:3000
```

**Vercel Production:**
```bash
vercel --prod
# → https://your-app.vercel.app
```

Both work the same way! The `api/index.js` file is identical to `server.js` but structured for Vercel's serverless environment.

---

## 🌍 Custom Domain (Optional)

Add your own domain:

```bash
vercel domains add your-hospital-api.com
```

Then update DNS records as Vercel instructs.

---

## 🔄 Automatic Deployments

### Option 1: GitHub Integration
1. Push your code to GitHub
2. Connect repo to Vercel dashboard
3. Every push = automatic deployment!

### Option 2: Git Integration
```bash
# Connect to git
vercel git connect

# Every git push deploys automatically
git push
```

---

## 🐛 Troubleshooting

### Database Connection Issues
- Make sure `DATABASE_URL` environment variable is set
- Redeploy after adding env variables

### 404 Errors
- Check `vercel.json` routes configuration
- Make sure `api/index.js` exists

### Timeout Issues
- Vercel has 10s timeout for free tier
- Optimize slow queries if needed

---

## 📝 Environment Variables Best Practices

**Never hardcode credentials!** Use environment variables:

```javascript
// Good ✅
connectionString: process.env.DATABASE_URL

// Bad ❌
connectionString: 'postgresql://user:pass@host/db'
```

---

## 🎉 You're All Set!

Your hospital API is now:
- ✅ Serverless (auto-scales)
- ✅ Global CDN (fast worldwide)
- ✅ HTTPS enabled (secure)
- ✅ Zero maintenance (Vercel handles infrastructure)
- ✅ Free tier available

**Deploy command:**
```bash
vercel --prod
```

Then share your API URL with your voice agent! 🚀

---

## 📞 Support

- **Vercel Docs:** https://vercel.com/docs
- **Vercel Discord:** https://vercel.com/discord
- **Your API Docs:** Check `API_DOCUMENTATION.md`

---

**Built with ❤️ for seamless deployment!**
